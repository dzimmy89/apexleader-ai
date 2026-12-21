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
  "show",
  "email",
  "direct",
  "other",
] as const;
export type SalesPageSource = (typeof SALES_PAGE_SOURCES)[number];

export const SALES_PAGE_COLLECTION = "sales_page_daily";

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

/** Days are cut in Mountain Time so they line up with the content tracker. */
export function dayKey(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Denver" }).format(now);
}
