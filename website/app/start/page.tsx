import type { Metadata } from "next";
import Image from "next/image";
import { Check, X } from "lucide-react";
import { AttributionCapture } from "@/components/AttributionCapture";
import { CTAButton } from "@/components/CTAButton";
import { FAQAccordion, type FaqItem } from "@/components/FAQAccordion";
import { Logo } from "@/components/brand/Logo";
import { PlanSheet } from "@/components/home/PlanSheet";
import { Scribble } from "@/components/home/Scribble";
import { StartBooking } from "@/components/start/StartBooking";
import { StartCta, StartHeaderCta, StartStickyCta, StartVisit } from "@/components/start/StartCta";
import { PORTFOLIO, PORTFOLIO_STATUS, type PortfolioBusiness } from "@/content/portfolio";
import { disclaimer, URLS } from "@/content/site";
import { BRAND } from "@/lib/brand";
import { getPackages, planNote } from "@/lib/coaching/packages";
import { allLessons, getCoursesInOrder } from "@/lib/learn/catalog";

// Prices come from the live coaching packages (Firestore), as on the home page.
export const dynamic = "force-dynamic";

const TITLE = "Get AI doing real work in your business";
const DESCRIPTION = `A free 30-minute call with ${BRAND.coachName}. Pick the first job AI should take off your plate and get a written one-page plan, whether or not you hire him.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/start" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/start" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const STEPS = [
  {
    title: "Tell David how your week runs",
    body: "Where the hours go, what you keep putting off, and which tools you already pay for.",
  },
  {
    title: "Pick the first job for AI",
    body: "One job, the right tool for it, and what still needs your OK before it goes out.",
  },
  {
    title: "Get your plan by email",
    body: "The first agent to set up, the tools and the steps. Yours to keep, whether or not you hire David.",
  },
] as const;

const FOR_YOU = [
  "You run a business and do too much of the work yourself.",
  "You have tried AI, or pay for it, and it still isn't doing real work.",
  "You want someone to set it up with you, not another course to finish.",
] as const;

const NOT_FOR_YOU = [
  "You want a promise about income. We do not make them.",
  "You want it all done without you. You decide what AI may do in your business.",
  "You want a big custom software build with a large team.",
] as const;

const FAQS: readonly FaqItem[] = [
  {
    question: "Is the call really free?",
    answer:
      "Yes. It is 30 minutes on Google Meet with David, and no card is taken. You get the written plan either way. Coaching is a separate, paid package.",
  },
  {
    question: "Do I need to be technical?",
    answer: "No. Most clients start with chat assistants and no-code tools. If you write code, the plan goes further.",
  },
  {
    question: "Which AI tools will we use?",
    answer: "The ones that fit the job, such as Claude, Gemini or Codex. We pick by task, not by hype.",
  },
  {
    question: "Do you guarantee results?",
    answer:
      "No. We measure how long a job takes before and after so you can see what changed. Results depend on your business and how you apply the work.",
  },
  {
    question: "Can I get a refund on coaching?",
    answer:
      "Kickstart and Operator: full refund within 14 days if no session has been held. Inner Circle is non-refundable.",
  },
];

const SECTION = "px-6 py-[var(--space-section)]";
const UI = "font-[family-name:var(--font-ui)]";
const H2 = "text-balance text-center text-[length:var(--text-h2)] text-[var(--color-text)]";
const LINK = "underline underline-offset-4 hover:text-[var(--color-text)]";

/**
 * /start: where every social link lands. One promise, David's own businesses
 * as the proof, and one action repeated down the page: book the free call in
 * the calendar at the bottom. No site menu, on purpose. Counts live in
 * lib/sales-page.
 */
export default async function StartPage() {
  const packages = await getPackages({ activeOnly: true });
  const online = PORTFOLIO.filter((b) => b.status !== "building" && b.screenshot);
  const lessonCount = getCoursesInOrder().reduce((sum, course) => sum + allLessons(course).length, 0);
  const numbers = [
    { value: PORTFOLIO.filter((b) => b.status === "live").length, label: "of his own businesses live today" },
    { value: PORTFOLIO.filter((b) => b.status !== "live").length, label: "more in beta or being built" },
    { value: lessonCount, label: "written lessons on this site" },
  ];

  return (
    <>
      <AttributionCapture />
      <StartVisit />
      <header className="border-b border-[var(--color-border)] px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 py-3">
          <span className="text-[1.25rem] leading-none text-[var(--color-text)] sm:text-[1.375rem]">
            <Logo />
          </span>
          <StartHeaderCta />
        </div>
      </header>

      <main>
        <section id="start-hero" className="overflow-hidden px-6 pb-[var(--space-section)] pt-8 md:pt-14">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div className="text-center lg:text-left">
              <h1 className="text-balance text-[length:var(--text-display)] leading-[1.04] text-[var(--color-text)]">
                Get AI doing real work in your business. I&apos;ll set it up{" "}
                <Scribble>
                  <span className="serif-em">with you.</span>
                </Scribble>
              </h1>
              <p className="mx-auto mt-7 max-w-xl text-pretty text-[length:var(--text-lead)] leading-[1.55] text-[var(--color-text-muted)] lg:mx-0">
                Without code, a big team, or another month of watching tutorials.
              </p>
              <StartCta surface="hero" className="mt-8 lg:items-start" />
            </div>
            <figure className="mx-auto w-full max-w-[16rem] sm:max-w-[20rem] lg:max-w-[24rem]">
              <div className="sheet aspect-[4/5] rotate-[1.2deg] overflow-hidden rounded-[18px]">
                <Image
                  src="/images/david-zimmerman-studio.jpg"
                  alt={`${BRAND.coachName}, founder of ${BRAND.name}`}
                  width={1056}
                  height={1320}
                  priority
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 20rem, 16rem"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className={`${UI} mt-5 text-balance text-center text-[length:var(--text-small)] text-[var(--color-text-muted)]`}>
                {BRAND.coachName}. Every call is with him.
              </figcaption>
            </figure>
          </div>
        </section>

        <section aria-label="What David has built" className="border-y border-[var(--color-border)] px-6">
          <dl className="mx-auto grid max-w-4xl grid-cols-3 gap-4 py-10 text-center sm:gap-8">
            {numbers.map((n) => (
              <div key={n.label} className="flex flex-col-reverse justify-end">
                <dt className={`${UI} mt-2 text-[length:var(--text-small)] leading-snug text-[var(--color-text-muted)]`}>
                  {n.label}
                </dt>
                <dd className="font-[family-name:var(--font-display)] text-[2.5rem] font-semibold leading-none text-[var(--color-text)] sm:text-5xl">
                  {n.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={SECTION}>
          <div className="mx-auto max-w-6xl">
            <h2 className={H2}>
              He runs his own businesses <span className="serif-em">this way.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-[var(--color-text-muted)]">
              These are David&apos;s own, not client results. Each one shows which AI does which job.
            </p>
            <ul className="mt-12 grid gap-8 md:grid-cols-2">
              {online.map((business) => (
                <CaseCard key={business.slug} business={business} />
              ))}
            </ul>
            <StartCta surface="proof" className="mt-12" />
          </div>
        </section>

        <section className={`${SECTION} overflow-hidden`}>
          <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div>
              <h2 className="text-balance text-[length:var(--text-h2)] text-[var(--color-text)]">
                Thirty minutes, and you leave with <span className="serif-em">a plan.</span>
              </h2>
              <ol className="mt-10 grid gap-7">
                {STEPS.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
                    <span
                      aria-hidden="true"
                      className="font-[family-name:var(--font-display)] text-[1.75rem] font-semibold leading-none text-[var(--color-accent)]"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-[1.25rem] text-[var(--color-text)]">{step.title}</h3>
                      <p className={`${UI} mt-1 text-[length:var(--text-ui)] text-[var(--color-text-muted)]`}>
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <PlanSheet />
          </div>
        </section>

        <section className={SECTION}>
          <div className="mx-auto max-w-5xl">
            <h2 className={H2}>
              Is this <span className="serif-em">for you?</span>
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <FitList title="It is, if" items={FOR_YOU} fits />
              <FitList title="It is not, if" items={NOT_FOR_YOU} />
            </div>
            <StartCta surface="fit" className="mt-10" />
          </div>
        </section>

        <section className="theme-ink">
          <div className={`${SECTION} mx-auto max-w-4xl`}>
            <h2 className={H2}>
              What it costs <span className="serif-em">if you carry on</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-[var(--color-text-muted)]">
              The call and the plan are free either way. These are the packages David may suggest.
            </p>
            <ul className="panel mt-10 divide-y divide-[var(--color-border)]">
              {packages.map((pkg) => {
                const note = planNote(pkg);
                return (
                  <li
                    key={pkg.id}
                    className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
                  >
                    <div>
                      <h3 className="text-[1.25rem] text-[var(--color-text)]">{pkg.name}</h3>
                      <p className={`${UI} mt-1 text-[length:var(--text-ui)] text-[var(--color-text-muted)]`}>
                        {pkg.tagline} {pkg.sessionCount} private sessions over {pkg.durationWeeks} weeks.
                      </p>
                    </div>
                    <p className="shrink-0 sm:text-right">
                      <span className="block font-[family-name:var(--font-display)] text-3xl font-semibold leading-none tabular-nums text-[var(--color-text)]">
                        {pkg.priceDisplay}
                      </span>
                      {note ? (
                        <span className={`${UI} mt-1 block text-[length:var(--text-small)] text-[var(--color-text-muted)]`}>
                          {note}
                        </span>
                      ) : null}
                    </p>
                  </li>
                );
              })}
            </ul>
            <p className={`${UI} mt-6 text-center text-[length:var(--text-small)] text-[var(--color-text-muted)]`}>
              Kickstart and Operator: full refund within 14 days if no session has been held. Inner Circle is
              non-refundable.
            </p>
          </div>
        </section>

        <section id="book" className={`${SECTION} border-b border-[var(--color-border)]`}>
          <h2 className={H2}>
            Get your free <span className="serif-em">AI plan</span>
          </h2>
          <p className="mb-10 mt-4 text-center text-[var(--color-text-muted)]">Two quick questions, then pick a time.</p>
          <StartBooking entryPrice={packages[0]?.priceDisplay ?? null} />
        </section>

        <section className={SECTION}>
          <div className="mx-auto max-w-3xl">
            <h2 className={`${H2} mb-10`}>
              Before you <span className="serif-em">book</span>
            </h2>
            <FAQAccordion items={FAQS} />
          </div>
        </section>

        <section className="px-6 pb-[var(--space-section)]">
          <div className="panel mx-auto max-w-3xl p-6 text-center md:p-10">
            <h2 className="text-[length:var(--text-h3)] text-[var(--color-text)]">Not ready to talk yet?</h2>
            <p className="mx-auto mt-3 max-w-xl text-[var(--color-text-muted)]">
              Get three real jobs done by AI this week. Eight short, free lessons, no code. All it takes is your email.
            </p>
            <CTAButton href="/plan" variant="ghost" location="start_footer_plan" className="mt-6">
              Send me the free lessons
            </CTAButton>
          </div>
        </section>
      </main>

      <footer
        className={`${UI} border-t border-[var(--color-border)] px-6 pb-28 pt-10 text-sm leading-relaxed text-[var(--color-text-muted)] md:pb-10`}
      >
        <div className="mx-auto max-w-5xl space-y-4">
          <p>
            <span className="font-semibold text-[var(--color-text)]">Disclaimer. </span>
            {disclaimer}
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/privacy" className={LINK}>
              Privacy
            </a>
            <a href="/terms" className={LINK}>
              Terms
            </a>
            <a href={`mailto:${URLS.email}`} className={LINK}>
              {URLS.email}
            </a>
            <span>
              © {new Date().getFullYear()} {BRAND.legalName}
            </span>
          </p>
        </div>
      </footer>
      <StartStickyCta />
    </>
  );
}

function CaseCard({ business }: { business: PortfolioBusiness }) {
  const status = PORTFOLIO_STATUS[business.status];
  return (
    <li className="panel flex flex-col overflow-hidden">
      {business.screenshot ? (
        <Image
          src={business.screenshot.src}
          alt={business.screenshot.alt}
          width={1440}
          height={900}
          sizes="(min-width: 768px) 36rem, 92vw"
          className="aspect-[16/10] w-full border-b border-[var(--color-border)] object-cover object-top"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[1.375rem] text-[var(--color-text)]">{business.name}</h3>
          <span className={`chip ${status.chip}`}>{status.label}</span>
        </div>
        <p className="mt-2 text-[var(--color-text-muted)]">{business.oneLine}</p>
        <ul className={`${UI} mt-5 space-y-4 border-t border-[var(--color-border)] pt-5 text-[length:var(--text-ui)]`}>
          {business.team.slice(0, 2).map((agent) => (
            <li key={agent.role}>
              <p className="font-semibold text-[var(--color-text)]">
                {agent.role}: {agent.tool}
              </p>
              <p className="mt-0.5 text-[var(--color-text-muted)]">
                {agent.task} {agent.rule}.
              </p>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function FitList({ title, items, fits = false }: { title: string; items: readonly string[]; fits?: boolean }) {
  const Icon = fits ? Check : X;
  return (
    <div className="panel p-6 md:p-8">
      <h3 className="text-[length:var(--text-h3)]">{title}</h3>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed text-[var(--color-text)]">
            <Icon
              size={20}
              aria-hidden="true"
              className={`mt-1 shrink-0 ${fits ? "text-[var(--color-success)]" : "text-[var(--color-text-faint)]"}`}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
