"use client";

import { useEffect, useRef, useState } from "react";
import { CTAButton } from "@/components/CTAButton";
import { CalendarPicker } from "@/components/coaching/CalendarPicker";
import { trackCoachingDiscoveryBooked } from "@/lib/gtm";
import { salesPageSource, trackSalesPage } from "@/lib/sales-page/track-client";
import { cn } from "@/lib/utils";

/** `note` starts the question box in the calendar form, so David sees the answer before the call. */
const JOBS = [
  { id: "email", label: "Email, quotes and follow-up", note: "Email, quotes and follow-up." },
  { id: "books", label: "Invoices, receipts and the books", note: "Invoices, receipts and the books." },
  { id: "marketing", label: "Marketing and content", note: "Marketing and content." },
  { id: "unsure", label: "I'm not sure yet", note: "" },
] as const;

type Job = (typeof JOBS)[number];
type Fit = "yes" | "no";

function Choice({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "min-h-[52px] w-full cursor-pointer rounded-[10px] border px-4 py-3 text-left font-[family-name:var(--font-ui)] text-base font-medium transition-colors",
        selected
          ? "border-[var(--color-accent)] bg-[var(--color-accent-subtle)] text-[var(--color-accent)]"
          : "border-[var(--color-border-strong)] bg-[var(--color-panel)] text-[var(--color-text)] hover:border-[var(--color-accent)]"
      )}
    >
      {children}
    </button>
  );
}

const LEGEND = "font-[family-name:var(--font-ui)] text-lg font-semibold leading-snug text-[var(--color-text)]";

/** Two taps, then David's calendar. "Not right now" gets the free lessons instead. */
export function StartBooking({ entryPrice }: { entryPrice: string | null }) {
  const [job, setJob] = useState<Job | null>(null);
  const [fit, setFit] = useState<Fit | null>(null);
  const [source, setSource] = useState("start_page");
  const nextRef = useRef<HTMLDivElement>(null);
  const timePicked = useRef(false);

  useEffect(() => setSource(`start_page_${salesPageSource()}`), []);

  useEffect(() => {
    if (fit) nextRef.current?.scrollIntoView({ block: "start" });
  }, [fit]);

  function chooseFit(next: Fit) {
    if (next === fit) return;
    setFit(next);
    trackSalesPage(next === "yes" ? "fit_yes" : "fit_no");
  }

  return (
    <div className="mx-auto max-w-3xl">
      <fieldset>
        <legend className={LEGEND}>What should AI take off your plate first?</legend>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {JOBS.map((option) => (
            <Choice key={option.id} selected={job?.id === option.id} onClick={() => setJob(option)}>
              {option.label}
            </Choice>
          ))}
        </div>
      </fieldset>

      {job ? (
        <fieldset className="mt-10">
          <legend className={LEGEND}>
            The call and the plan are free. Coaching {entryPrice ? `starts at ${entryPrice}` : "is a paid package"}, and
            only if we both decide it is a fit. Does that work for you?
          </legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Choice selected={fit === "yes"} onClick={() => chooseFit("yes")}>
              Yes, show me the times
            </Choice>
            <Choice selected={fit === "no"} onClick={() => chooseFit("no")}>
              Not right now
            </Choice>
          </div>
        </fieldset>
      ) : null}

      <div ref={nextRef} className="scroll-mt-6" aria-live="polite">
        {job && fit === "yes" ? (
          <div className="pt-10">
            <CalendarPicker
              source={source}
              askQuestion
              prefillNote={job.note}
              onTimePicked={() => {
                if (timePicked.current) return;
                timePicked.current = true;
                trackSalesPage("time_picked");
              }}
              onBooked={() => {
                trackSalesPage("booked");
                trackCoachingDiscoveryBooked();
                // The confirmation is much shorter than the form it replaces, so bring it back into view.
                requestAnimationFrame(() => nextRef.current?.scrollIntoView({ block: "start" }));
              }}
            />
            <p className="mt-4 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
              Calls need 24 hours notice. The call is recorded so your plan is built from what you said. You can ask
              David not to record.
            </p>
          </div>
        ) : null}
        {fit === "no" ? (
          <div className="pt-10">
            <div className="panel p-6 md:p-8">
              <h3 className="text-[length:var(--text-h3)]">No problem. Start free.</h3>
              <p className="mt-3 text-[var(--color-text-muted)]">
                Eight short lessons walk you through three real jobs done by AI this week. No code, and no card.
              </p>
              <CTAButton href="/plan" track="internal" location="start_not_now" className="mt-6">
                Send me the free lessons
              </CTAButton>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
