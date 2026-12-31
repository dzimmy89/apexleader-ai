import Link from "next/link";
import { disclaimer, URLS } from "@/content/site";
import { BRAND } from "@/lib/brand";
import { Logo } from "@/components/brand/Logo";

const linkClass =
  "font-[family-name:var(--font-ui)] text-[15px] text-[var(--color-text)] hover:text-[var(--color-accent)]";

const FREE_GUIDES = [
  { href: "/university/paths/start-from-zero", label: "Start using AI from zero" },
  { href: "/university/paths/get-more-customers", label: "Get more customers with AI" },
  { href: "/university/paths/get-paid-and-keep-the-books", label: "Invoices and bookkeeping with AI" },
  { href: "/university/paths/build-my-website", label: "Build a website with AI" },
  { href: "/ai-tool-prices", label: "AI tool prices" },
  { href: "/plan", label: "Free one-week AI plan" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
          <div>
            <span className="text-2xl text-[var(--color-text)]">
              <Logo markSize={34} />
            </span>
            <p className="mt-3 max-w-xs text-[var(--color-text-muted)]">
              {BRAND.tagline}.
            </p>
          </div>

          <div>
            <h3 className="section-eyebrow mb-4">Explore</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/course" className={linkClass}>
                  The course
                </Link>
              </li>
              <li>
                <Link href="/university" className={linkClass}>
                  Lessons
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className={linkClass}>
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/coaching" className={linkClass}>
                  1-on-1 coaching
                </Link>
              </li>
              <li>
                <Link href="/about" className={linkClass}>
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="section-eyebrow mb-4">Free guides</h3>
            <ul className="space-y-3">
              {FREE_GUIDES.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className={linkClass}>
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="section-eyebrow mb-4">Clients</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/start" className={linkClass}>
                  Free 30-minute call
                </Link>
              </li>
              <li>
                <Link href="/account" className={linkClass}>
                  Your account and coaching
                </Link>
              </li>
              <li>
                <a href={`mailto:${URLS.email}`} className={linkClass}>
                  {URLS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 max-w-4xl font-[family-name:var(--font-ui)] text-sm leading-relaxed text-[var(--color-text-muted)]">
          <span className="font-semibold text-[var(--color-text)]">Disclaimer. </span>
          {disclaimer}
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-[var(--color-border)] pt-6 font-[family-name:var(--font-ui)] text-sm text-[var(--color-text-muted)] md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/press" className="hover:text-[var(--color-text)]">
              Press
            </Link>
            <Link href="/privacy" className="hover:text-[var(--color-text)]">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[var(--color-text)]">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
