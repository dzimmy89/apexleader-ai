/**
 * Funnel counts for the social sales page (/start). First-party and
 * anonymous: one Firestore document a day holding totals per step and per
 * traffic source. No cookie, IP address or visitor id is stored.
 */

export const SALES_PAGE_STEPS = ["visit", "video_play", "cta_tap", "fit_yes", "fit_no", "time_picked", "booked"] as const;
export type SalesPageStep = (typeof SALES_PAGE_STEPS)[number];

/** Sources our own links use (the utm_source on posts); anything else counts as other. */
export const SALES_PAGE_SOURCES = [
  "youtube",
  "x",
  "linkedin",
  "facebook",
  "instagram",
  "tiktok",
  "telegram",
  "spotify",
  "twitch",
  "kick",
  "skool",
  "show",
  "email",
  "direct",
  "other",
] as const;
export type SalesPageSource = (typeof SALES_PAGE_SOURCES)[number];

export const SALES_PAGE_COLLECTION = "sales_page_daily";

/** Same daily document for the email sign-up page (/plan): visits only, plus byLink per source and campaign. */
export const EMAIL_PAGE_COLLECTION = "email_page_daily";

/** Campaign names our own links use; anything else counts as other. */
export const EMAIL_PAGE_CAMPAIGNS = ["daily_brief", "checklist", "plan", "free_call", "none", "other"] as const;
export type EmailPageCampaign = (typeof EMAIL_PAGE_CAMPAIGNS)[number];

export function parseStep(raw: unknown): SalesPageStep | null {
  return SALES_PAGE_STEPS.find((s) => s === raw) ?? null;
}

/** Closed list on purpose: the value becomes a document field name. */
export function normalizeSource(raw: unknown): SalesPageSource {
  const text = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (!text) return "direct";
  if (text === "twitter") return "x";
  return SALES_PAGE_SOURCES.find((s) => s === text) ?? "other";
}

/** Closed list for the same reason as the sources. */
export function normalizeCampaign(raw: unknown): EmailPageCampaign {
  const text = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (!text) return "none";
  return EMAIL_PAGE_CAMPAIGNS.find((c) => c === text) ?? "other";
}

/** The byLink field name, "source|campaign": the key the content tracker uses for sign-ups too. */
export function linkKey(source: unknown, campaign: unknown): string {
  return `${normalizeSource(source)}|${normalizeCampaign(campaign)}`;
}

/** Days are cut in Mountain Time so they line up with the content tracker. */
export function dayKey(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Denver" }).format(now);
}
