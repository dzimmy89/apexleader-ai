import type { Metadata } from "next";
import Link from "next/link";
import { PRICE_CHANGES, TOOL_PRICES } from "@/content/tool-prices";
import { BRAND } from "@/lib/brand";
import { breadcrumbNode, JsonLd, organizationNode } from "@/lib/seo/json-ld";

export const metadata: Metadata = {
  title: "AI tool prices for a one-person business",
  alternates: { canonical: "/ai-tool-prices" },
  description:
    "What Claude, ChatGPT, Gemini, Grok and GitHub cost each month, plan by plan, copied from each maker's own pricing page with the date it was checked.",
};

/** The free course that teaches a tool, shown under its table. */
const LESSONS_FOR: Record<string, { href: string; label: string } | undefined> = {
  Claude: { href: "/university/claude-for-founders", label: "Claude lessons for business owners" },
  Gemini: { href: "/university/google-gemini", label: "Gemini and NotebookLM lessons" },
  GitHub: { href: "/university/github-for-founders", label: "GitHub lessons for business owners" },
};

function day(iso: string): string {
  const [year, month, date] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[month - 1]} ${date}, ${year}`;
}

export default function AiToolPricesPage() {
  const newest = TOOL_PRICES.map((t) => t.checkedOn).sort().at(-1) ?? "";
  return (
    <>
      <JsonLd
        data={[
          organizationNode(),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "AI tool prices", path: "/ai-tool-prices" },
          ]),
        ]}
      />
      <section className="mx-auto max-w-6xl px-6 pb-10 pt-12 md:pt-20">
        <p className="font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
          Price tracker · last checked {day(newest)}
        </p>
        <h1 className="mt-3 max-w-4xl text-[length:var(--text-display)] leading-[1.04] text-[var(--color-text)]">
          What the main AI tools cost <span className="serif-em">a one-person business.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[length:var(--text-lead)] leading-[1.6] text-[var(--color-text-muted)]">
          Every price below is copied from the maker&apos;s own pricing page, in US dollars before tax, with the day
          we read it. Prices change often, so follow the source link before you buy.
        </p>
        <p className="mt-4 max-w-2xl font-[family-name:var(--font-ui)] text-[length:var(--text-body)] leading-[1.6] text-[var(--color-text-muted)]">
          Not sure what you need? This free lesson helps you choose{" "}
          <Link
            href="/university/one-person-company/lessons/lesson-02-pick-your-stack-at-20-100-and-300-a-month"
            className="underline underline-offset-4"
          >
            which tools to buy at $20, $100 and $300 a month
          </Link>
          .
        </p>
      </section>

      <section className="border-y border-[var(--color-border-muted)]">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-text)]">
            The short version
          </h2>
          <p className="mt-3 max-w-3xl font-[family-name:var(--font-ui)] text-[length:var(--text-body)] leading-[1.6] text-[var(--color-text-muted)]">
            The standard paid plan for one person is $20 a month at Claude (Pro) and ChatGPT (Plus), and $19.99 at
            Google (AI Pro). Each of the three also has a free plan. The heavier plans start at about $100 a month.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-[var(--space-section)]">
        <div className="space-y-16">
          {TOOL_PRICES.map((tool) => (
            <div key={tool.tool}>
              <h2 className="text-[length:var(--text-h2)] text-[var(--color-text)]">
                {tool.tool} <span className="serif-em">plans.</span>
              </h2>
              <p className="mt-2 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
                Source:{" "}
                <a href={tool.sourceUrl} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                  {tool.sourceLabel}
                </a>
                , checked {day(tool.checkedOn)}
              </p>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[44rem] table-fixed border-collapse text-left font-[family-name:var(--font-ui)] text-[length:var(--text-body)]">
                  <thead>
                    <tr className="border-b border-[var(--color-border-muted)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
                      <th scope="col" className="w-[22%] py-3 pr-6 font-medium">Plan</th>
                      <th scope="col" className="w-[22%] py-3 pr-6 font-medium">Paying monthly</th>
                      <th scope="col" className="w-[22%] py-3 pr-6 font-medium">Paying yearly</th>
                      <th scope="col" className="py-3 font-medium">Who it is for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tool.plans.map((plan) => (
                      <tr key={plan.plan} className="border-b border-[var(--color-border-muted)] align-top">
                        <th scope="row" className="py-3 pr-6 font-semibold text-[var(--color-text)]">{plan.plan}</th>
                        <td className="py-3 pr-6 text-[var(--color-text)]">{plan.monthly}</td>
                        <td className="py-3 pr-6 text-[var(--color-text-muted)]">{plan.yearly ?? "Not shown"}</td>
                        <td className="py-3 text-[var(--color-text-muted)]">{plan.forWho}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {LESSONS_FOR[tool.tool] ? (
                <p className="mt-4 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
                  Learn to use it:{" "}
                  <Link href={LESSONS_FOR[tool.tool]!.href} className="underline underline-offset-4">
                    {LESSONS_FOR[tool.tool]!.label}
                  </Link>
                </p>
              ) : null}
            </div>
          ))}
        </div>

        <h2 className="mt-20 text-[length:var(--text-h2)] text-[var(--color-text)]">
          What changed <span className="serif-em">since last time.</span>
        </h2>
        {PRICE_CHANGES.length === 0 ? (
          <p className="mt-4 max-w-2xl font-[family-name:var(--font-ui)] text-[length:var(--text-body)] leading-[1.6] text-[var(--color-text-muted)]">
            This is the first edition, so there are no changes to report yet. Each price change will be listed here
            with its date.
          </p>
        ) : (
          <ul className="mt-4 max-w-3xl space-y-2 font-[family-name:var(--font-ui)] text-[length:var(--text-body)] leading-[1.6] text-[var(--color-text-muted)]">
            {PRICE_CHANGES.map((c) => (
              <li key={`${c.on}-${c.change}`}>
                <strong className="text-[var(--color-text)]">{day(c.on)}:</strong> {c.change}
              </li>
            ))}
          </ul>
        )}

        <h2 className="mt-20 text-[length:var(--text-h2)] text-[var(--color-text)]">
          How we <span className="serif-em">check.</span>
        </h2>
        <p className="mt-4 max-w-2xl font-[family-name:var(--font-ui)] text-[length:var(--text-body)] leading-[1.6] text-[var(--color-text-muted)]">
          Once a month we open each maker&apos;s pricing page and copy the plan names and prices as written. Where a
          page shows no yearly price, the table says so. We do not rank the tools here, and no maker pays to be
          listed. You may quote these tables with a link to this page. To see how {BRAND.coachFirstName} uses these
          tools on real work, start with the{" "}
          <Link href="/university" className="underline underline-offset-4">
            free lessons
          </Link>
          .
        </p>
      </section>
    </>
  );
}
