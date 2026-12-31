import { SENDER_EMAIL, getSiteOrigin } from "@/lib/env";
import { escapeHtml } from "@/lib/html";
import { sendEmail } from "@/lib/gmail";

/**
 * Email to the owner when a client signs a coaching agreement. Best effort:
 * the signature is already saved, so a failed send is logged and never thrown.
 * Clients are never emailed by this.
 */
export async function sendAgreementSignedNotice(args: {
  clientEmail: string;
  signerName: string;
  packageName: string;
}): Promise<{ ok: boolean; error?: string }> {
  const who = args.signerName.replace(/\s+/g, " ").trim().slice(0, 120) || args.clientEmail;
  const pkg = args.packageName || "Coaching";
  const link = `${getSiteOrigin()}/admin/contacts/${encodeURIComponent(args.clientEmail)}`;
  const line = `${who} (${args.clientEmail}) signed the ${pkg} coaching agreement. They can book sessions now.`;
  try {
    const sent = await sendEmail({
      to: SENDER_EMAIL,
      purpose: "transactional",
      subject: `Signed: ${pkg} coaching agreement, ${who}`,
      text: `${line}\n\nTheir contact page: ${link}`,
      html: `<p>${escapeHtml(line)}</p><p><a href="${escapeHtml(link)}">Open their contact page</a></p>`,
      log: { source: "agreement_signed_notice" },
    });
    if (!sent.ok) console.error("[agreement-signed-notice] not sent:", sent.error);
    return { ok: sent.ok, ...(sent.error ? { error: sent.error } : {}) };
  } catch (e) {
    const error = e instanceof Error ? e.message : String(e);
    console.error("[agreement-signed-notice] failed:", error);
    return { ok: false, error };
  }
}
