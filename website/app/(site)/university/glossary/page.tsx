import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/system";
import { BRAND } from "@/lib/brand";
import { allLessons, getCoursesInOrder } from "@/lib/learn/catalog";
import { readPiece } from "@/lib/learn/content";
import { glossaryTerms, termsInLesson } from "@/lib/learn/glossary";

export const metadata: Metadata = {
  title: "Glossary: AI and web words in plain English",
  alternates: { canonical: "/university/glossary" },
  description: `Every technical word the ${BRAND.name} lessons use, each explained in one or two plain sentences, with the lessons that teach it.`,
};

/** For each term, the first lessons (in path order) that use it. */
function lessonsByTerm(perTerm = 3) {
  const out = new Map<string, { href: string; title: string }[]>();
  for (const course of getCoursesInOrder()) {
    for (const lesson of allLessons(course)) {
      const raw = readPiece(course.id, "lessons", lesson.slug);
      if (!raw) continue;
      for (const t of termsInLesson(raw, 100)) {
        const list = out.get(t.id) ?? [];
        if (list.length < perTerm) list.push({ href: `/university/${course.id}/lessons/${lesson.slug}`, title: lesson.title });
        out.set(t.id, list);
      }
    }
  }
  return out;
}

export default function GlossaryPage() {
  const terms = glossaryTerms();
  const used = lessonsByTerm();
  const letters = [...new Set(terms.map((t) => t.term[0]!.toUpperCase()))];
  return (
    <section className="px-6 pb-[var(--space-section)] pt-16 md:pt-24">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          eyebrow="Course library"
          title="Glossary"
          intro={`${terms.length} words the lessons use, each in plain English. You don't need to learn them all. Look one up when a lesson uses it.`}
        />
        <nav aria-label="Jump to a letter" className="mt-8 flex flex-wrap gap-x-1 font-[family-name:var(--font-ui)] text-[length:var(--text-small)]">
          {letters.map((l) => (
            <a key={l} href={`#letter-${l}`} className="inline-flex min-h-[44px] min-w-[36px] items-center justify-center font-semibold text-[var(--color-text)] hover:text-[var(--color-accent)]">
              {l}
            </a>
          ))}
        </nav>
        <dl className="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border-strong)]">
          {terms.map((t, i) => {
            const letter = t.term[0]!.toUpperCase();
            const firstOfLetter = i === 0 || terms[i - 1]!.term[0]!.toUpperCase() !== letter;
            const lessons = used.get(t.id) ?? [];
            return (
              <div key={t.id} id={t.id} className="scroll-mt-24 py-5">
                {firstOfLetter ? <span id={`letter-${letter}`} className="block scroll-mt-24" /> : null}
                <dt className="text-[1.25rem] leading-snug text-[var(--color-text)]">{t.term}</dt>
                <dd className="mt-1 leading-relaxed text-[var(--color-text-muted)]">{t.plain}</dd>
                {lessons.length ? (
                  <dd className="mt-2 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
                    Used in:{" "}
                    {lessons.map((l, n) => (
                      <span key={l.href}>
                        {n > 0 ? " · " : ""}
                        <Link href={l.href} className="underline underline-offset-2 hover:text-[var(--color-accent)]">
                          {l.title}
                        </Link>
                      </span>
                    ))}
                  </dd>
                ) : null}
              </div>
            );
          })}
        </dl>
        <p className="mt-8 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
          <Link href="/university" className="underline underline-offset-2 hover:text-[var(--color-accent)]">
            Back to the course library
          </Link>
        </p>
      </div>
    </section>
  );
}
