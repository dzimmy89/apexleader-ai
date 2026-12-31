import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import type { Firestore } from "firebase-admin/firestore";
import { NextRequest } from "next/server";
import { setDbForTests } from "../lib/firebase-admin";
import { setSendEmailForTests, type SendEmailOptions, type SendEmailResult } from "../lib/gmail";
import { createSignatureRequest } from "../lib/coaching/signatures";
import { POST } from "../app/api/coaching/contract/[token]/route";
import { createMemoryFirestore, type MemoryFirestore } from "./fixtures/memory-firestore";

// The owner gets one email when a client signs, and a mail problem never
// costs the client their signature.

let mem: MemoryFirestore;
let mails: SendEmailOptions[] = [];
let reply: () => Promise<SendEmailResult>;

beforeEach(() => {
  mem = createMemoryFirestore();
  mails = [];
  reply = async () => ({ ok: true, messageId: "m1", threadId: "t1" });
  setDbForTests(mem as unknown as Firestore);
  setSendEmailForTests(async (opts) => {
    mails.push(opts);
    return reply();
  });
  process.env.JWT_SECRET = "test-signed-notice";
  delete process.env.CONTRACTS_GCS_BUCKET;
});

afterEach(() => {
  setDbForTests(undefined);
  setSendEmailForTests(undefined);
});

async function requestToken(): Promise<string> {
  const created = await createSignatureRequest({
    clientId: "ada@example.com",
    packageId: "foundations",
    planId: "2pay",
    signerName: "ada@example.com",
    signerEmail: "ada@example.com",
  });
  assert.ok(created.ok && created.token, created.error);
  return created.token;
}

function sign(token: string, typedName: string) {
  return POST(
    new NextRequest(`https://fromaitobusiness.com/api/coaching/contract/${token}`, {
      method: "POST",
      body: JSON.stringify({ typedName, signatureDataUri: null }),
    }),
    { params: Promise.resolve({ token }) }
  );
}

describe("agreement signed notice", () => {
  it("emails the owner once, with the name the client typed", async () => {
    const token = await requestToken();
    const res = await sign(token, "Ada <b>Client</b>");
    assert.equal(res.status, 200);
    assert.equal(mails.length, 1);
    assert.equal(mails[0]?.to, "hello@fromaitobusiness.com");
    assert.equal(mails[0]?.subject, "Signed: Kickstart coaching agreement, Ada <b>Client</b>");
    assert.match(mails[0]?.text || "", /ada@example\.com/);
    assert.doesNotMatch(mails[0]?.html || "", /<b>/);
    assert.ok(mem.store.get("client_records/ada@example.com")?.contractSignedAt);

    const again = await sign(token, "Ada Client");
    assert.equal(again.status, 400);
    assert.equal(mails.length, 1, "signing twice sends no second email");
  });

  it("keeps the signature when the email fails", async () => {
    for (const fail of [
      async () => ({ ok: false, error: "down" }),
      async () => {
        throw new Error("down");
      },
    ]) {
      reply = fail;
      const token = await requestToken();
      const res = await sign(token, "Ada Client");
      assert.equal(res.status, 200);
      assert.ok(mem.store.get("client_records/ada@example.com")?.contractSignedAt);
    }
  });

  it("sends nothing when no name was typed", async () => {
    const res = await sign(await requestToken(), " ");
    assert.equal(res.status, 400);
    assert.equal(mails.length, 0);
  });
});
