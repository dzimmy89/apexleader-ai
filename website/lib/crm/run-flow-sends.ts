import {
  claimStepForSend,
  collectPendingEmails,
  exitFlowDoc,
  markStepAttemptFailed,
  markStepSent,
  markStepSkipped,
  recordSendReceipt,
  releaseStepClaim,
  type PendingEmail,
} from "@/lib/flows";
import type { FlowDoc } from "@/lib/crm/types";
import { getTemplate } from "@/lib/email-templates";
import { sendEmail } from "@/lib/gmail";
import { getDb } from "@/lib/firebase-admin";
import type { LeadRecord } from "@/lib/crm/lead-lifecycle";
import { marketingSendBlockReason } from "@/lib/marketing-sends";
import { unsubscribeUrlFor } from "@/lib/email-tokens";
import { readerLinkTokenFor } from "@/lib/learn/reader-links";
import { executeProcessFlows } from "@/lib/crm/process-flows-runner";
import { isSuppressed } from "@/lib/suppression";
import { isInsideTextingHours, isSmsSuppressed, sendSms, smsSendBlockReason } from "@/lib/sms";
import { automatedSendBlockedByManualOnly } from "@/lib/crm/contacts";

/**
 * Sends (or, in a dry run, previews) the given due flow steps with the live
 * checks and effects: the marketing switch, suppression, manual-only contacts,
 * the claim that stops two runs sending the same step, and so on. The flows
 * cron calls it for everything due; sendDueFlowStepsNow calls it for one flow.
 */
export async function runFlowSends(pending: PendingEmail[], dryRun: boolean) {
  const db = getDb();
  return executeProcessFlows({
    dryRun,
    blocked: marketingSendBlockReason(),
    pending,
    loadLead: async (email) => {
      const lead = await db.collection("leads").doc(email).get();
      return lead.exists ? (lead.data() as LeadRecord) : undefined;
    },
    loadSuppressed: (email) => isSuppressed(email),
    loadManualOnly: (email) => automatedSendBlockedByManualOnly(email, "confirmed_or_paid"),
    loadFirstName: async (userId, leadData) => {
      const user = await db.collection("users").doc(userId).get();
      return user.data()?.firstName || leadData?.firstName || leadData?.name?.split(" ")[0] || "";
    },
    effects: {
      sendEmail,
      unsubscribeUrlFor,
      getTemplate,
      readerLinkTokenFor,
      claimStepForSend,
      recordSendReceipt,
      releaseStepClaim,
      markStepSent,
      markStepSkipped,
      markStepAttemptFailed,
      exitFlow: exitFlowDoc,
      sendSms: (opts) => sendSms(opts),
      smsBlockReason: () => smsSendBlockReason(),
      smsSuppressed: isSmsSuppressed,
      insideTextingHours: isInsideTextingHours,
    },
  });
}

/**
 * Sends whatever is due on one flow right away, so a lead who just confirmed
 * gets the day-0 email ("Your exercise: …") within seconds instead of at the
 * next cron run. Safe to race the cron: each step is claimed before it sends.
 * Never throws; a failure leaves the step for the cron.
 */
export async function sendDueFlowStepsNow(flowDocId: string | null | undefined): Promise<void> {
  if (!flowDocId) return;
  try {
    const snap = await getDb().collection("flows").doc(flowDocId).get();
    if (!snap.exists) return;
    const data = snap.data() as FlowDoc;
    if (data.status !== "active") return;
    const pending = collectPendingEmails([{ id: snap.id, data }], Date.now());
    if (pending.length === 0) return;
    await runFlowSends(pending, false);
  } catch (e) {
    console.error("[flows] send-now failed; the cron will retry", flowDocId, e);
  }
}
