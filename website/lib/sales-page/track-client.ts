"use client";

import { pushEvent } from "@/lib/gtm";
import { normalizeSource, type SalesPageSource, type SalesPageStep } from "./events";

/** Where this visit came from, by the utm_source on the link (always one of our own names). */
export function salesPageSource(): SalesPageSource {
  if (typeof window === "undefined") return "direct";
  return normalizeSource(new URLSearchParams(window.location.search).get("utm_source"));
}

/** Counts a step for /start, in Tag Manager and in our own daily totals. */
export function trackSalesPage(step: SalesPageStep, props: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const source = salesPageSource();
  pushEvent({ event: `sales_page_${step}`, ...props, sales_page_source: source });
  void fetch("/api/sales-page/event", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ step, source }),
    keepalive: true,
  }).catch(() => {});
}

/** Counts a visit to the email sign-up page (/plan), by the tags on the link that opened it. */
export function trackEmailPageVisit() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  void fetch("/api/sales-page/event", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      page: "email",
      step: "visit",
      source: params.get("utm_source") ?? "",
      campaign: params.get("utm_campaign") ?? "",
    }),
    keepalive: true,
  }).catch(() => {});
}
