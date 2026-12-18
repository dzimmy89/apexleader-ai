import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { TrackedLink } from "@/components/TrackedLink";
import { StickyCta } from "@/components/editorial/StickyCta";
import { NextOpenings } from "@/components/home/NextOpenings";
import { Scribble } from "@/components/home/Scribble";
import { PORTFOLIO } from "@/content/portfolio";
import { URLS } from "@/content/site";
import { BRAND } from "@/lib/brand";
import { getPackages, isPublicPlan, type CoachingPackage } from "@/lib/coaching/packages";
import { JsonLd, faqNode } from "@/lib/seo/json-ld";

// Prices come from the live coaching packages (Firestore), so the page is
// rendered on request; the build has no database credentials.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: `${BRAND.name}: run your business with an AI team` },
  description: `${BRAND.coachName} sets up an AI team in your business with you. Book a free 30-minute call and leave with a written one-page AI plan, whether or not you hire him.`,
  alternates: { canonical: "/" },
};

/**
 * The homepage has one job: get a visitor to pick a time for the free call.
 * Every section answers one question a buyer has before booking, in order:
 * what is this and who is it (hero), is he real (proof bar), does he get my
 * problem (pains), what happens on the call, what does the result look like,
 * what does it cost, who will I talk to, what about my doubts, then the ask
 * again. The course stays one quiet link at the end.
 */

const PAINS = [
  {
    quote: "I pay for four AI tools and really use one.",
    body: "Every tool promises to save time. Without a plan for which job each one does, they become more tabs.",
    fix: "On the call we pick one job and the one tool for it.",
  },
  {
    quote: "Sunday night is invoices and receipts.",
    body: "Admin eats the hours you should spend selling or resting, and it is the easiest work to hand to an agent.",
    fix: "On the call we map what an AI bookkeeper can take.",
  },
  {
    quote: "Leads go cold because I reply three days later.",
    body: "One person can't answer every message fast. An AI assistant can draft the reply in minutes for your OK.",
    fix: "On the call we sketch your follow-up agent.",
  },
] as const;

const CALL_STEPS = [
  {
    when: "Before · 2 minutes",
    title: "A short prep guide",
    body: "After you book you get a few questions to think about, so the call starts on your business and not on small talk.",
  },
  {
    when: "On the call · 30 minutes",
    title: "We map your week",
    body: "We find the jobs AI can take, pick the first one and choose the tools. If coaching fits, I'll say which package and why.",
  },
  {
    when: "After · yours to keep",
    title: "A written one-page AI plan",
    body: "Emailed to you after the call: the first agent to set up, the tools and the steps. Use it with me or on your own.",
    keep: true,
  },
] as const;

const PROOF_SLUGS = ["the-node", "we-like-food", "omnifolio", "zins"];

const HOME_FAQ = [
  {
    question: "Do I need to be technical?",
    answer:
      "No. Most clients start with chat assistants and no-code tools. If you write code, the plan goes further.",
  },
  {
    question: "Is the call a sales pitch?",
    answer:
      "It is a working session on your business. If coaching fits, I'll say which package and why. If it doesn't, you still get the written plan.",
  },
  {
    question: "Why is the call recorded?",
    answer:
      "So I can listen instead of taking notes, and so your written plan is built from what you said. The recording is used for your plan and nothing else, and you can ask me not to record.",
  },
  {
    question: "Which AI tools will we use?",
    answer:
      "The ones that fit the job: Claude, Gemini, Grok bots, Grok Build, Codex and others. We pick by task, not by hype.",
  },
  {
    question: "How much time does coaching take each week?",
    answer:
      "Plan on the session plus two to three hours of building. The point is to get hours back quickly.",
  },
  {
    question: "Do you guarantee results?",
    answer:
      "No. We measure how long a job takes before and after so you can see what changed. Results depend on your business and how you apply the work.",
  },
] as const;

function planNote(pkg: CoachingPackage): string | null {
  const plans = pkg.paymentPlans.filter(isPublicPlan).filter((p) => p.installments > 1);
  if (plans.length === 0) return null;
  const longest = plans.reduce((a, b) => (b.installments > a.installments ? b : a));
  const each = longest.perPayment.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: longest.perPayment % 1 === 0 ? 0 : 2,
  });
  return `or ${longest.installments} × ${each}`;
}

export default async function HomePage() {
  const packages = await getPackages({ activeOnly: true });
  const recommendedId =
    packages.find((p) => p.badge)?.id ?? packages[Math.min(1, packages.length - 1)]?.id;
  const proof = PROOF_SLUGS.map((slug) => PORTFOLIO.find((b) => b.slug === slug)).filter(
    (b): b is NonNullable<typeof b> => Boolean(b)
  );

  return (
    <>
      <JsonLd data={faqNode(HOME_FAQ)} />

      {/* Hero: the result, the person, the times. */}
      <section data-sticky-guard className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-16">
          <div>
            <h1 className="text-[length:var(--text-display)] leading-[1.04] text-[var(--color-text)]">
              Run your business with an AI team. I&apos;ll set it up{" "}
              <Scribble>
                <span className="serif-em">with you.</span>
              </Scribble>
            </h1>
            <p className="mt-8 max-w-xl text-[length:var(--text-lead)] leading-[1.6] text-[var(--color-text-muted)]">
              I&apos;m {BRAND.coachName}. I run my own businesses on Claude, Gemini, Grok bots and
              coding agents. On a{" "}
              <strong className="font-semibold text-[var(--color-text)]">free 30-minute call</strong>{" "}
              we find the work in your week that AI should take first, and you leave with{" "}
              <strong className="font-semibold text-[var(--color-text)]">a written plan</strong>,
              whether or not you hire me.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CTAButton
                href={`${URLS.coachingDiscovery}?source=home_hero`}
                size="lg"
                location="hero_home_call"
              >
                Pick a time for your free call
              </CTAButton>
              <CTAButton href="#the-call" variant="ghost" size="lg" track="internal" location="hero_home_how">
                What happens on the call
              </CTAButton>
            </div>
            <p className="mt-5 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-faint)]">
              30 minutes on Google Meet · No pitch deck · Written plan emailed after
            </p>
            <p className="mt-3 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
              Not ready for a call?{" "}
              <TrackedLink
                href="/plan"
                location="hero_home_plan"
                className="font-semibold text-[var(--color-text)] underline decoration-[var(--color-accent-fill)] underline-offset-4"
              >
                Get 3 real jobs done by AI this week, free
              </TrackedLink>
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[26rem] lg:pb-20 lg:pl-8">
            <div className="sheet hidden aspect-[4/5] overflow-hidden rounded-[18px] rotate-[1.2deg] sm:block">
              <Image
                src="/images/david-zimmerman-studio.jpg"
                alt={`${BRAND.coachName}, founder of ${BRAND.name}`}
                width={1056}
                height={1320}
                priority
                sizes="(min-width: 1024px) 26rem, 90vw"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div
              id="book"
              className="sheet relative scroll-mt-28 rounded-[14px] p-5 sm:-mt-16 sm:ml-3 sm:mr-2 sm:-rotate-[1.5deg] lg:absolute lg:bottom-0 lg:-left-4 lg:m-0 lg:w-[23rem]"
            >
              <div className="mb-4 flex items-center gap-3">
                <Image
                  src="/images/david-zimmerman-studio.jpg"
                  alt=""
                  width={112}
                  height={140}
                  className="h-12 w-12 shrink-0 rounded-full object-cover object-top sm:hidden"
                />
                <div>
                  <h2 className="font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] font-semibold tracking-normal text-[var(--color-text)]">
                    Next open times
                  </h2>
                  <p className="font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-faint)]">
                    Live from {BRAND.coachFirstName}&apos;s calendar · your time zone
                  </p>
                </div>
              </div>
              <NextOpenings days={1} location="home_hero" />
            </div>
          </div>
        </div>
      </section>

      {/* Proof: real businesses, shown. */}
      <section className="border-y border-[var(--color-border)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:items-center md:gap-10">
          <p className="font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] leading-snug text-[var(--color-text-muted)]">
            Businesses I built and run with the same tools I teach.{" "}
            <Link href="/portfolio" className="whitespace-nowrap font-medium text-[var(--color-accent)] underline-offset-4 hover:underline">
              See the portfolio
            </Link>
          </p>
          <ul className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {proof.map((b) => (
              <li key={b.slug}>
                <Link href={`/portfolio/${b.slug}`} className="group block">
                  {b.screenshot ? (
                    <span className="sheet block aspect-[16/10] overflow-hidden rounded-[10px]">
                      <Image
                        src={b.screenshot.src}
                        alt=""
                        width={1440}
                        height={900}
                        sizes="(min-width: 768px) 14rem, 45vw"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </span>
                  ) : null}
                  <span className="mt-2.5 block font-[family-name:var(--font-ui)] text-[length:var(--text-small)] font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">
                    {b.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pains, as the notes an owner would stick on the monitor. */}
      <section className="mx-auto max-w-6xl px-6 py-[var(--space-section)]">
        <h2 className="max-w-3xl text-[length:var(--text-h2)] text-[var(--color-text)]">
          You know AI could run half your week. <span className="serif-em">It isn&apos;t yet.</span>
        </h2>
        <ul className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
          {PAINS.map((pain, i) => (
            <li key={pain.quote}>
              <div className={`sticky-note ${["-rotate-[1.6deg]", "rotate-[1.1deg]", "-rotate-[0.8deg]"][i % 3]}`}>
                <p className="serif-em text-[1.75rem] leading-[1.15] lg:text-[2rem]">&ldquo;{pain.quote}&rdquo;</p>
              </div>
              <p className="mt-6 font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] text-[var(--color-text-muted)]">
                {pain.body}
              </p>
              <p className="mt-2 font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] font-semibold text-[var(--color-text)]">
                {pain.fix}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* The call, and the plan you keep. */}
      <section id="the-call" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-[var(--space-section)]">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <h2 className="text-[length:var(--text-h2)] text-[var(--color-text)]">
              Thirty minutes, and you leave with <span className="serif-em">a plan.</span>
            </h2>
            <ol className="mt-10 grid gap-7">
              {CALL_STEPS.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
                  <span className="font-[family-name:var(--font-display)] text-[1.75rem] font-semibold leading-none text-[var(--color-accent)]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[1.25rem] text-[var(--color-text)]">{step.title}</h3>
                    <p className="mt-1 font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] text-[var(--color-text-muted)]">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CTAButton href={`${URLS.coachingDiscovery}?source=home_call_steps`} location="home_call_steps">
                Book the free call
              </CTAButton>
              <p className="font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-faint)]">
                The call is recorded so your plan is built from what you said.
              </p>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-[30rem] px-3 pb-6 pt-3 sm:px-6">
            <div aria-hidden="true" className="paper-sheet absolute inset-x-6 bottom-2 top-8 rounded-md rotate-[3.5deg] sm:left-12" />
            <div className="paper-sheet relative rounded-md p-7 -rotate-[1.6deg] sm:p-10">
              <div className="flex items-baseline justify-between gap-4 border-b-2 border-[#1b1f2a] pb-3">
                <p className="font-[family-name:var(--font-display)] text-[1.375rem] font-semibold">Your one-page AI plan</p>
                <p className="font-[family-name:var(--font-ui)] text-[length:var(--text-caption)] text-[var(--color-text-faint)]">Example</p>
              </div>
              <p className="mt-4 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
                Rolling Ledger · food truck bookkeeping
              </p>
              <dl className="font-[family-name:var(--font-ui)]">
                <dt className="mt-6 text-[length:var(--text-caption)] font-semibold text-[var(--color-text-faint)]">First agent</dt>
                <dd className="mt-1 text-[1.1875rem] font-semibold leading-snug">Invoice chaser, drafts reminders for your OK</dd>
                <dt className="mt-5 text-[length:var(--text-caption)] font-semibold text-[var(--color-text-faint)]">Tools</dt>
                <dd className="mt-1">Claude · Gmail · Google Sheets</dd>
                <dt className="mt-5 text-[length:var(--text-caption)] font-semibold text-[var(--color-text-faint)]">This week</dt>
                <dd className="mt-1">
                  <ol className="list-decimal space-y-1 pl-5 text-[length:var(--text-ui)]">
                    <li>Export overdue invoices to one sheet</li>
                    <li>Write the reminder rules in plain words</li>
                    <li>Run it Monday, check each draft</li>
                  </ol>
                </dd>
              </dl>
              <p aria-hidden="true" className="hand-note absolute -right-14 top-[7.25rem] hidden -rotate-[9deg] text-[1.625rem] leading-none xl:block">
                start here
                <svg viewBox="0 0 60 30" className="ml-auto mt-1 block h-6 w-12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M56 4 C 44 20, 26 24, 6 20" />
                  <path d="M14 13 L 5 20 L 15 26" />
                </svg>
              </p>
            </div>
            <figcaption className="sr-only">An example of the one-page plan emailed after the call, for the course&apos;s example business.</figcaption>
          </figure>
        </div>
      </section>

      {/* Pricing, on an ink band. */}
      <section id="pricing" className="theme-ink scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 py-[var(--space-section)]">
          <h2 className="max-w-3xl text-[length:var(--text-h2)] text-[var(--color-text)]">
            {packages.length === 3 ? "Three ways" : "Ways"} to work together. Every one starts with{" "}
            <span className="serif-em">the free call.</span>
          </h2>
          <ul data-sticky-guard className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-start">
            {packages.map((pkg) => {
              const recommended = pkg.id === recommendedId;
              const note = planNote(pkg);
              return (
                <li
                  key={pkg.id}
                  className={`relative flex flex-col gap-4 rounded-[var(--radius-lg)] p-7 ${
                    recommended
                      ? "parchment-card !border-transparent shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] lg:-translate-y-4"
                      : "border border-[var(--color-border)]"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className={`text-[1.375rem] ${recommended ? "" : "text-[var(--color-text)]"}`}>{pkg.name}</h3>
                    {recommended ? (
                      <span className="serif-em text-[1.25rem] text-[var(--color-coaching-ink)]">Recommended</span>
                    ) : null}
                  </div>
                  <p className="flex flex-wrap items-baseline gap-x-2.5">
                    <span className="font-[family-name:var(--font-display)] text-[2.75rem] font-semibold leading-none tracking-tight tabular-nums">
                      {pkg.priceDisplay}
                    </span>
                    {note ? (
                      <span
                        className={`font-[family-name:var(--font-ui)] text-[length:var(--text-small)] ${
                          recommended ? "text-[var(--color-text-muted-on-parchment)]" : "text-[var(--color-text-faint)]"
                        }`}
                      >
                        {note}
                      </span>
                    ) : null}
                  </p>
                  <p
                    className={`font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] ${
                      recommended ? "text-[var(--color-text-muted-on-parchment)]" : "text-[var(--color-text-muted)]"
                    }`}
                  >
                    {pkg.tagline}
                  </p>
                  <ul className="grid flex-1 content-start gap-2 font-[family-name:var(--font-ui)] text-[length:var(--text-ui)]">
                    <li className="flex gap-2">
                      <Check size={16} className="mt-1 shrink-0 text-[var(--color-positive)]" aria-hidden />
                      {pkg.sessionCount} private sessions over {pkg.durationWeeks} weeks
                    </li>
                    {pkg.deliverables.slice(0, 2).map((d) => (
                      <li key={d} className="flex gap-2">
                        <Check size={16} className="mt-1 shrink-0 text-[var(--color-positive)]" aria-hidden />
                        {d}
                      </li>
                    ))}
                    {pkg.bestFor ? (
                      <li
                        className={`mt-1 text-[length:var(--text-small)] ${
                          recommended ? "text-[var(--color-text-muted-on-parchment)]" : "text-[var(--color-text-muted)]"
                        }`}
                      >
                        Best for: {pkg.bestFor.charAt(0).toLowerCase() + pkg.bestFor.slice(1)}
                      </li>
                    ) : null}
                  </ul>
                  <CTAButton
                    href={`${URLS.coachingDiscovery}?packageId=${pkg.id}&source=home_pricing`}
                    variant={recommended ? "coaching" : "ghost"}
                    track="coaching"
                    location={`home_pricing_${pkg.id}`}
                    className="w-full"
                  >
                    Talk about {pkg.name}
                  </CTAButton>
                </li>
              );
            })}
          </ul>
          <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
            <li>
              <strong className="font-semibold text-[var(--color-text)]">14-day full refund</strong> if you
              change your mind before the first session
            </li>
            <li>
              <strong className="font-semibold text-[var(--color-text)]">No pressure</strong> to buy on the call
            </li>
            <li>
              <Link href="/coaching" className="text-[var(--color-accent)] underline-offset-4 hover:underline">
                Everything in each package
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Founder */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-[var(--space-section)] md:grid-cols-[minmax(0,20rem)_1fr] md:items-center md:gap-16">
        <div className="sheet mx-auto w-full max-w-[20rem] overflow-hidden rounded-[18px] -rotate-[1deg]">
          <Image
            src="/images/david-zimmerman-studio.jpg"
            alt={`${BRAND.coachName}, founder of ${BRAND.name}`}
            width={1056}
            height={1320}
            sizes="(min-width: 768px) 20rem, 70vw"
            className="w-full object-cover"
          />
        </div>
        <div>
          <blockquote className="serif-em text-[clamp(1.875rem,1.3rem+1.8vw,2.75rem)] leading-[1.15] text-[var(--color-text)]">
            &ldquo;Most owners know AI could build and run their business. They don&apos;t know where
            to start. I give you the plan, the tools and someone to check your work each week.&rdquo;
          </blockquote>
          <p className="mt-8 max-w-2xl font-[family-name:var(--font-ui)] text-[length:var(--text-body)] text-[var(--color-text-muted)]">
            I build with these tools every day, then teach what works. I&apos;ve built and run my
            own businesses as one person with an AI team: the sites, the marketing, the sales
            follow-up and the books. Every coaching session is with me, not an assistant.
          </p>
          <p className="mt-4 max-w-2xl font-[family-name:var(--font-ui)] text-[length:var(--text-body)] text-[var(--color-text-muted)]">
            My method is simple. Map how the work gets done today, hand one piece to AI and get
            it working well, then do the next.
          </p>
          <p className="mt-6 font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] font-semibold text-[var(--color-text)]">
            {BRAND.coachName}{" "}
            <Link href="/about" className="font-normal text-[var(--color-accent)] underline-offset-4 hover:underline">
              About me
            </Link>
          </p>
        </div>
      </section>

      {/* Questions */}
      <section className="mx-auto max-w-6xl border-t border-[var(--color-border)] px-6 py-[var(--space-section)]">
        <h2 className="text-[length:var(--text-h2)] text-[var(--color-text)]">
          Before you <span className="serif-em">book</span>
        </h2>
        <div className="mt-8 grid gap-x-12 md:grid-cols-2">
          {HOME_FAQ.map((item, i) => (
            <details key={item.question} open={i === 0} className="group border-t border-[var(--color-border)] py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-text)] [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden className="text-[var(--color-accent)] group-open:hidden">+</span>
                <span aria-hidden className="hidden text-[var(--color-accent)] group-open:inline">−</span>
              </summary>
              <p className="mt-3 font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] text-[var(--color-text-muted)]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* The ask, again */}
      <section data-sticky-guard className="mx-auto max-w-6xl px-6 pb-10">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-16">
          <div>
            <h2 className="text-[length:var(--text-h2)] text-[var(--color-text)]">
              Pick a time. Leave with <span className="serif-em">a plan.</span>
            </h2>
            <p className="mt-5 max-w-xl font-[family-name:var(--font-ui)] text-[length:var(--text-body)] text-[var(--color-text-muted)]">
              Thirty minutes on your business, free. The worst case is a written AI plan you can
              use on your own.
            </p>
          </div>
          <div className="sheet rounded-[18px] p-6 md:p-8">
            <p className="mb-4 font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] font-semibold text-[var(--color-text)]">
              Next open times
            </p>
            <NextOpenings days={1} location="home_closer" />
          </div>
        </div>
        <p className="mt-12 border-t border-[var(--color-border)] pt-6 font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] text-[var(--color-text-muted)]">
          Not ready to talk?{" "}
          <Link
            href="/university"
            className="font-semibold text-[var(--color-text)] underline decoration-[var(--color-accent)] underline-offset-4"
          >
            Read the free lessons
          </Link>{" "}
          and book when you are.
        </p>
      </section>

      <StickyCta
        page="home"
        location="home_sticky"
        label="Pick a time"
        href={`${URLS.coachingDiscovery}?source=home_sticky`}
        variant="coaching"
        note={`Free 30-min call with ${BRAND.coachFirstName}`}
      />
    </>
  );
}
