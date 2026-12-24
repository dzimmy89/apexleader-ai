import { NextRequest, NextResponse } from "next/server";
import { isCronDryRun, verifyCronAuth } from "@/lib/cron-auth";
import { getPendingEmails } from "@/lib/flows";
import { runFlowSends } from "@/lib/crm/run-flow-sends";
import { sendConfirmReminders } from "@/lib/crm/confirm-reminder";
import { maybeSendPaymentDigest } from "@/lib/coaching/payment-digest";
import { syncCoachingCalendar } from "@/lib/coaching/session-sync";
import { findMeetRecording, publishMeetRecording } from "@/lib/coaching/meet-recordings";
import { processCallPlans } from "@/lib/coaching/call-plans";

export async function GET(request: NextRequest) {
  if (!verifyCronAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    return await processFlows(request);
  } catch (e) {
    // Only the cron caller (who holds CRON_SECRET) sees this, so the reason
    // is returned to make a failed run readable from the workflow log.
    console.error("[process-flows] failed", e);
    const error = e instanceof Error ? `${e.name}: ${e.message}` : String(e);
    return NextResponse.json({ ok: false, error: error.slice(0, 500) }, { status: 500 });
  }
}

async function processFlows(request: NextRequest) {
  const dryRun = isCronDryRun(request);
  const pending = await getPendingEmails();
  const result = await runFlowSends(pending, dryRun);

  if (result.dryRun) {
    return NextResponse.json(result);
  }

  // Owner-only morning digest of manual payments due. At most once per day.
  let paymentDigest: string = "error";
  try {
    paymentDigest = (await maybeSendPaymentDigest()).status;
  } catch (e) {
    console.error("[process-flows] payment digest", e);
  }

  // One "confirm your email" reminder for lesson leads a day after signup.
  let confirmReminders: string = "error";
  try {
    const r = await sendConfirmReminders();
    confirmReminders = `sent ${r.sent} of ${r.checked} checked`;
  } catch (e) {
    console.error("[process-flows] confirm reminders", e);
  }

  // Coaching sessions and Meet recordings from the coach calendar.
  let calendarSync: string = "error";
  try {
    const sync = await syncCoachingCalendar({
      findRecording: findMeetRecording,
      publishRecording: publishMeetRecording,
    });
    calendarSync = `created ${sync.created}, updated ${sync.updated}, recordings ${sync.recordings}${sync.recordingError ? `, recording error: ${sync.recordingError.slice(0, 160)}` : ""}${sync.accountErrors.length ? `, not read: ${sync.accountErrors.join("; ").slice(0, 200)}` : ""}`;
  } catch (e) {
    console.error("[process-flows] calendar sync", e);
  }

  // Written one-page plans for discovery calls whose transcript is ready.
  let callPlans: string = "error";
  try {
    const plans = await processCallPlans();
    callPlans = `sent ${plans.sent}, for review ${plans.review}, waiting ${plans.waiting}, alerts ${plans.alerted}, errors ${plans.errors}`;
  } catch (e) {
    console.error("[process-flows] call plans", e);
  }

  return NextResponse.json({
    ok: true,
    calendarSync,
    callPlans,
    confirmReminders,
    marketingBlocked: result.marketingBlocked,
    pending: result.pending,
    sent: result.sent,
    skipped: result.skipped,
    failed: result.failed,
    deferred: result.deferred,
    exited: result.exited,
    textsSent: result.textsSent,
    paymentDigest,
  });
}
