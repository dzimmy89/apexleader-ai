"use client";

import { useEffect, useState } from "react";
import { trackSalesPage } from "@/lib/sales-page/track-client";
import { cn } from "@/lib/utils";

export const START_CTA_LABEL = "Get my free AI plan";

/** The page's one action. Every button goes to the calendar further down the same page. */
export function StartCta({ surface, className }: { surface: string; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <a
        href="#book"
        onClick={() => trackSalesPage("cta_tap", { surface })}
        className="btn btn-primary btn-lg w-full sm:w-auto"
      >
        {START_CTA_LABEL}
      </a>
      <p className="text-center font-[family-name:var(--font-ui)] text-[15px] text-[var(--color-text-muted)]">
        Free 30-minute call on Google Meet. You keep the plan either way.
      </p>
    </div>
  );
}

export function StartHeaderCta() {
  return (
    <a
      href="#book"
      onClick={() => trackSalesPage("cta_tap", { surface: "header" })}
      className="btn btn-secondary btn-sm hidden shrink-0 sm:inline-flex"
    >
      Book a call
    </a>
  );
}

/** Counts the visit once per page load. */
export function StartVisit() {
  useEffect(() => trackSalesPage("visit"), []);
  return null;
}

/** Phone bar: shown between the hero and the booking section, so it never doubles a visible button. */
export function StartStickyCta() {
  const [heroGone, setHeroGone] = useState(false);
  const [bookReached, setBookReached] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("start-hero");
    const book = document.getElementById("book");
    if (!hero || !book) return;
    const heroObserver = new IntersectionObserver(([entry]) => setHeroGone(!entry.isIntersecting));
    // The tall top margin keeps "already scrolled past it" counted as reached.
    const bookObserver = new IntersectionObserver(([entry]) => setBookReached(entry.isIntersecting), {
      rootMargin: "100000px 0px 0px 0px",
    });
    heroObserver.observe(hero);
    bookObserver.observe(book);
    return () => {
      heroObserver.disconnect();
      bookObserver.disconnect();
    };
  }, []);

  const show = heroGone && !bookReached;
  return (
    <div
      aria-hidden={!show}
      className={cn(
        "sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-bg)]/95 px-4 pt-2 backdrop-blur-md md:hidden",
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      )}
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href="#book"
        tabIndex={show ? 0 : -1}
        onClick={() => trackSalesPage("cta_tap", { surface: "sticky" })}
        className="btn btn-primary btn-block"
      >
        {START_CTA_LABEL}
      </a>
    </div>
  );
}
