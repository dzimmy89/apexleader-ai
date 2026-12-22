import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO } from "@/content/portfolio";
import { BRAND } from "@/lib/brand";
import { founderNode, JsonLd, organizationNode } from "@/lib/seo/json-ld";

/**
 * Press and guests page: one place a journalist or a podcast booker can check
 * who the founder is, what he speaks on and how to reach him. Every fact here
 * is already on the About page and came from David (2026-11-11). Do not add a
 * number, a client name or a result he has not approved.
 */

export const metadata: Metadata = {
  title: "Press and guests",
  alternates: { canonical: "/press" },
  description: `Book ${BRAND.coachName} for your podcast, or ask for a quote on how a one-person business hands real work to AI. He has built businesses since 2007.`,
};

const TOPICS = [
  {
    title: "The first three jobs to hand to AI",
    body: "Which everyday tasks a small business owner can hand over this week, and which ones to keep.",
  },
  {
    title: "Running a business as one person with an AI team",
    body: "How David builds and runs his own businesses with the same tools he teaches, and what broke along the way.",
  },
  {
    title: "Keeping customer data safe when you use AI tools",
    body: "The simple rule he gives every owner before any private data goes into a tool.",
  },
  {
    title: "AI for owners who are not technical",
    body: "Plain steps with no code, shown on real work from a real week.",
  },
];

const OFFERS = [
  {
    title: "A guest for your podcast or stream",
    body: "Tell us who listens and the episode you have in mind. David brings one worked example your audience can copy the same day.",
  },
  {
    title: "A quote for your story",
    body: "Send the question and your deadline. You get an answer in David's own words, with his name and role.",
  },
];

export default function PressPage() {
  const facts = [
    { label: "Founder", value: BRAND.coachName },
    { label: "Based in", value: "Wyoming, USA" },
    { label: "Building businesses since", value: "2007" },
    { label: "Businesses in the portfolio", value: String(PORTFOLIO.length) },
  ];
  const mail = `mailto:${BRAND.email}?subject=Press%20or%20guest%20request`;
  return (
    <>
      <JsonLd data={[organizationNode(), founderNode()]} />
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-14 pt-12 md:grid-cols-[1.2fr_0.8fr] md:items-center md:gap-16 md:pb-20 md:pt-20">
          <div>
            <p className="font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
              Press and guests
            </p>
            <h1 className="mt-3 text-[length:var(--text-display)] leading-[1.04] text-[var(--color-text)]">
              Book {BRAND.coachFirstName}, or <span className="serif-em">ask for a quote.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[length:var(--text-lead)] leading-[1.6] text-[var(--color-text-muted)]">
              {BRAND.name} teaches small business owners to hand real work to AI, one job at a time. If you write
              about small business or host a show, {BRAND.coachFirstName} is glad to help.
            </p>
            <p className="mt-6 text-[length:var(--text-body)] text-[var(--color-text)]">
              Write to{" "}
              <a href={mail} className="font-semibold underline underline-offset-4">
                {BRAND.email}
              </a>{" "}
              with your outlet or show, the topic, and your deadline.
            </p>
          </div>
          <div className="sheet w-full max-w-[22rem] justify-self-center overflow-hidden rounded-[18px] rotate-[1.2deg] md:justify-self-end">
            <Image
              src="/images/david-zimmerman-studio.jpg"
              alt={`${BRAND.coachName}, founder of ${BRAND.name}`}
              width={1056}
              height={1320}
              priority
              sizes="(min-width: 768px) 22rem, 70vw"
              className="w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--color-border-muted)]">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-6 px-6 py-8 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
                {f.label}
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-display)] text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] font-semibold leading-tight text-[var(--color-text)]">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-[var(--space-section)]">
        <h2 className="max-w-3xl text-[length:var(--text-h2)] text-[var(--color-text)]">
          What {BRAND.coachFirstName} can <span className="serif-em">speak on.</span>
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {TOPICS.map((t) => (
            <li key={t.title} className="border-t border-[var(--color-border-muted)] pt-5">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-text)]">{t.title}</h3>
              <p className="mt-2 font-[family-name:var(--font-ui)] text-[length:var(--text-body)] leading-[1.6] text-[var(--color-text-muted)]">
                {t.body}
              </p>
            </li>
          ))}
        </ul>

        <h2 className="mt-20 max-w-3xl text-[length:var(--text-h2)] text-[var(--color-text)]">
          What we can do <span className="serif-em">for you.</span>
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {OFFERS.map((o) => (
            <li key={o.title} className="border-t border-[var(--color-border-muted)] pt-5">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-text)]">{o.title}</h3>
              <p className="mt-2 font-[family-name:var(--font-ui)] text-[length:var(--text-body)] leading-[1.6] text-[var(--color-text-muted)]">
                {o.body}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-16 max-w-2xl font-[family-name:var(--font-ui)] text-[length:var(--text-small)] leading-[1.6] text-[var(--color-text-muted)]">
          More about {BRAND.coachFirstName} and what he has built is on the{" "}
          <Link href="/about" className="underline underline-offset-4">
            About page
          </Link>
          . You may use the{" "}
          <a href="/images/david-zimmerman-studio.jpg" className="underline underline-offset-4">
            photo on this page
          </a>{" "}
          with his name. He does not promise results he cannot measure.
        </p>
      </section>
    </>
  );
}
