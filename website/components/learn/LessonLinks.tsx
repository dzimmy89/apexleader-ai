import Link from "next/link";
import { glossaryHref, type GlossaryTerm } from "@/lib/learn/glossary";
import type { LessonLink } from "@/lib/learn/links";
import type { LearnPath } from "@/lib/learn/paths";
import { lessonHeading } from "@/lib/seo/search-titles";

const UI = "font-[family-name:var(--font-ui)] text-[length:var(--text-small)]";

/** Lessons to read first, as one short line above the lesson. */
export function BeforeThisLesson({ items }: { items: LessonLink[] }) {
  if (!items.length) return null;
  return (
    <aside aria-label="Before this lesson" className={`mb-6 border-l-[3px] border-[var(--color-border-strong)] pl-4 ${UI} text-[var(--color-text-muted)]`}>
      <span className="font-semibold text-[var(--color-text)]">Before this lesson: </span>
      {items.map((item, i) => (
        <span key={item.href}>
          {i > 0 ? " · " : ""}
          <Link href={item.href} className="underline underline-offset-2 hover:text-[var(--color-accent)]">
            {lessonHeading(item.course, item.lesson)}
          </Link>{" "}
          ({item.lesson.minutes} min)
        </span>
      ))}
    </aside>
  );
}

/** The glossary words a lesson uses, closed until the reader wants them. */
export function LessonWords({ terms }: { terms: GlossaryTerm[] }) {
  if (!terms.length) return null;
  return (
    <details className={`mb-8 border-y border-[var(--color-border)] py-3 ${UI}`}>
      <summary className="flex min-h-[44px] cursor-pointer items-center font-semibold text-[var(--color-text)]">
        Words in this lesson, in plain English ({terms.length})
      </summary>
      <dl className="mt-2 space-y-3 pb-2">
        {terms.map((t) => (
          <div key={t.id}>
            <dt className="font-semibold text-[var(--color-text)]">
              <Link href={glossaryHref(t.id)} className="hover:text-[var(--color-accent)]">
                {t.term}
              </Link>
            </dt>
            <dd className="text-[var(--color-text-muted)]">{t.plain}</dd>
          </div>
        ))}
      </dl>
      <p className="pb-1 text-[var(--color-text-muted)]">
        <Link href="/university/glossary" className="underline underline-offset-2 hover:text-[var(--color-accent)]">
          See every word in the glossary
        </Link>
      </p>
    </details>
  );
}

/** The goal paths this lesson is a step on, so a reader can follow the whole route. */
export function OnPaths({ items }: { items: { path: LearnPath; step: number }[] }) {
  if (!items.length) return null;
  return (
    <p className={`mt-14 ${UI} text-[var(--color-text-muted)]`}>
      <span className="font-semibold text-[var(--color-text)]">Part of a path: </span>
      {items.map(({ path, step }, i) => (
        <span key={path.id}>
          {i > 0 ? " · " : ""}
          <Link href={`/university/paths/${path.id}`} className="underline underline-offset-2 hover:text-[var(--color-accent)]">
            {path.title}
          </Link>{" "}
          (step {step} of {path.steps.length})
        </span>
      ))}
    </p>
  );
}

/** Lessons in other courses that go with this one. */
export function WorksWellWith({ items }: { items: LessonLink[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="pairs-heading" className="mt-14">
      <p id="pairs-heading" className="section-eyebrow">
        Works well with
      </p>
      <ol className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border-strong)]">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={`group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3 ${UI}`}>
              <span className="min-w-0">
                <span className="block font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">{lessonHeading(item.course, item.lesson)}</span>
                <span className="text-[var(--color-text-muted)]">
                  {item.course.title} · {item.lesson.number}
                </span>
              </span>
              <span className="mono-label normal-case tracking-normal">{item.lesson.minutes} min · open</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
