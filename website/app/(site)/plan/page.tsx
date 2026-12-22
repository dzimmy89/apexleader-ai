import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { EmailPageVisit } from "@/components/EmailPageVisit";
import { Check } from "lucide-react";
import { LoginForm } from "@/components/learn/LoginForm";
import { PageHeader } from "@/components/system";
import { getAccountEmail } from "@/lib/account/session";

/**
 * /plan: the free offer for people who are not ready to book a call. It is
 * the free AI Basics course, asked for with one email. Signing in from here
 * lands on that course, so the lead gets its follow-up series (the sign-in
 * route reads the course from `next`). Links from videos and posts point
 * here with utm tags, which AttributionCapture keeps for the lead.
 */
const START_PATH = "/university/ai-basics";

export const metadata: Metadata = {
  title: "Get 3 real jobs done by AI this week (free)",
  description:
    "A free short course for business owners: set up Claude, hand it your paperwork, check its work, and get three real jobs done this week. No code.",
  alternates: { canonical: "/plan" },
};

export const dynamic = "force-dynamic";

const POINTS = [
  "Set up Claude in 10 minutes, on your phone or laptop",
  "Ask for what you need in plain words, like briefing a new hire",
  "Hand it your paperwork and check its work",
  "Finish with three real jobs from your own week done",
] as const;

export default async function PlanPage() {
  if (await getAccountEmail()) redirect(START_PATH);
  return (
    <section className="px-6 py-[var(--space-section)]">
      <EmailPageVisit />
      <div className="mx-auto max-w-md">
        <PageHeader
          eyebrow="Free · 8 short lessons · no code"
          title="Get 3 real jobs done by AI this week"
          intro="Never used AI for work, or tried it and it didn't stick? Start here. Enter your email and the first lesson opens now."
        />
        <ul className="mt-6 space-y-2 text-[var(--color-text-muted)]">
          {POINTS.map((t) => (
            <li key={t} className="flex items-start gap-2">
              <Check size={16} className="mt-1 shrink-0 text-[var(--color-positive)]" aria-hidden />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <LoginForm next={START_PATH} />
        </div>
        <p className="mt-4 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] leading-relaxed text-[var(--color-text-muted)]">
          We email your sign-in link and the lessons. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
