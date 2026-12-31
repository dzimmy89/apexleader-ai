import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import type Stripe from "stripe";
import type { Firestore } from "firebase-admin/firestore";
import { setDbForTests } from "../lib/firebase-admin";
import { setSendEmailForTests } from "../lib/gmail";
import { getPackage, isPublicPlan, paymentPlanAddsUp } from "../lib/coaching/packages";
import { renderContract } from "../lib/coaching/contract-templates";
import { logManualPayment } from "../lib/coaching/manual-payments";
import { createCheckoutSession, endInstallmentSubscription, setStripeForTests } from "../lib/coaching/stripe";
import { createMemoryFirestore, type MemoryFirestore } from "./fixtures/memory-firestore";

// Kickstart in two payments is offered by link only:
// /coaching/pay?package=foundations&plan=2pay

let mem: MemoryFirestore;
let sent: Stripe.Checkout.SessionCreateParams[] = [];

beforeEach(() => {
  mem = createMemoryFirestore();
  sent = [];
  setDbForTests(mem as unknown as Firestore);
  setSendEmailForTests(async () => ({ ok: true, messageId: "m1", threadId: "t1" }));
  process.env.JWT_SECRET = "test-kickstart-two-payments";
  process.env.NEXT_PUBLIC_SITE_URL = "https://fromaitobusiness.com";
  process.env.SENDER_EMAIL = "hello@fromaitobusiness.com";
  delete process.env.STRIPE_PRICE_FOUNDATIONS_2PAY;
  delete process.env.STRIPE_PRICE_BUILD_LAUNCH_2PAY;
  setStripeForTests({
    checkout: {
      sessions: {
        create: async (params: Stripe.Checkout.SessionCreateParams) => {
          sent.push(params);
          return { id: "cs_1", url: "https://checkout.stripe.com/c/pay/cs_1" };
        },
      },
    },
  } as unknown as Stripe);
});

afterEach(() => {
  setDbForTests(undefined);
  setSendEmailForTests(undefined);
  setStripeForTests(undefined);
});

describe("Kickstart in two payments", () => {
  it("is 2 x $375, totals $750, and is not on the public list", async () => {
    const pkg = await getPackage("foundations");
    const plan = pkg?.paymentPlans.find((p) => p.id === "2pay");
    assert.ok(pkg && plan);
    assert.deepEqual([plan.installments, plan.perPayment, plan.total], [2, 375, 750]);
    assert.ok(paymentPlanAddsUp(plan));
    assert.ok(!pkg.paymentPlans.filter(isPublicPlan).some((p) => p.installments === 2));
    for (const id of ["mastery", "institutional"]) {
      assert.ok(!(await getPackage(id))?.paymentPlans.some((p) => p.id === "2pay"));
    }
  });

  it("opens a $375 monthly checkout without a saved Stripe price", async () => {
    const result = await createCheckoutSession({ packageId: "foundations", planId: "2pay", email: "" });
    assert.equal(result.ok, true, result.error);
    assert.equal(sent.length, 1);
    assert.equal(sent[0]?.mode, "subscription");
    const item = sent[0]?.line_items?.[0];
    assert.equal(item?.price_data?.unit_amount, 37500);
    assert.equal(item?.price_data?.recurring?.interval, "month");
    assert.equal(sent[0]?.metadata?.planId, "2pay");
    assert.equal(sent[0]?.subscription_data?.metadata?.installments, "2");
  });

  it("keeps Build and Launch out of card checkout", async () => {
    const result = await createCheckoutSession({ packageId: "build_launch", planId: "2pay", email: "" });
    assert.equal(result.ok, false);
    assert.equal(sent.length, 0);
  });

  it("still needs a saved price for the public plans", async () => {
    delete process.env.STRIPE_PRICE_FOUNDATIONS_3PAY;
    const result = await createCheckoutSession({ packageId: "foundations", planId: "3pay", email: "" });
    assert.equal(result.ok, false);
    assert.equal(sent.length, 0);
  });

  it("ends the subscription after exactly 2 payments", async () => {
    const start = Math.floor(Date.UTC(2027, 0, 4) / 1000);
    const end = Math.floor(Date.UTC(2027, 2, 4) / 1000);
    let count: number | undefined;
    setStripeForTests({
      subscriptions: {
        retrieve: async () => ({ id: "sub_1", schedule: null, items: { data: [{ price: { id: "price_1" } }] } }),
      },
      subscriptionSchedules: {
        create: async () => ({ id: "sched_1" }),
        retrieve: async () =>
          count
            ? { id: "sched_1", end_behavior: "cancel", phases: [{ start_date: start, end_date: end }] }
            : { id: "sched_1", end_behavior: "release", phases: [{ start_date: start }] },
        update: async (_id: string, params: Stripe.SubscriptionScheduleUpdateParams) => {
          const phase = params.phases?.[0] as { duration?: { interval_count?: number } } | undefined;
          count = phase?.duration?.interval_count;
          return { id: "sched_1" };
        },
      },
    } as unknown as Stripe);
    await endInstallmentSubscription({ subscriptionId: "sub_1", iterations: 2 });
    assert.equal(count, 2);
  });

  it("puts 2 payments of $375 in the agreement", async () => {
    const c = await renderContract({
      clientName: "Test Client",
      clientEmail: "client@example.com",
      packageId: "foundations",
      planId: "2pay",
    });
    assert.match(c.markdown, /2 payments of \$375 \(total \$750\)/);
    assert.doesNotMatch(c.markdown, /\{\{/);
  });

  it("logs a hand-taken first payment with the second due a month later", async () => {
    const result = await logManualPayment(
      {
        email: "client@example.com",
        name: "Test Client",
        amountUsd: 375,
        paidAt: "2026-12-30",
        packageId: "foundations",
        planId: "2pay",
        installmentNumber: 1,
        idempotencyKey: "k1",
      },
      "david"
    );
    assert.equal(result.ok, true, JSON.stringify(result));
    const schedule = mem.store.get("payment_schedules/client@example.com__foundations");
    const installments = schedule?.installments as Array<Record<string, unknown>>;
    assert.deepEqual(installments.map((i) => [i.amount, i.dueDate]), [
      [37500, "2026-12-30"],
      [37500, "2027-01-30"],
    ]);
  });
});
