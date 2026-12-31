import type { Metadata } from "next";
import { Download } from "lucide-react";
import { notFound } from "next/navigation";
import { PromptCard } from "@/components/books/PromptCard";
import { PageHeader } from "@/components/system";
import { BOOKS, getBook } from "@/content/books";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BOOKS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const book = getBook((await params).slug);
  if (!book) return {};
  return {
    title: `${book.title}: prompts and worksheets`,
    description: `Free resource page for the book ${book.title}. ${book.subtitle}`,
    alternates: { canonical: `/books/${book.slug}` },
  };
}

function day(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

const h2 = "text-[length:var(--text-h2)] text-[var(--color-text)]";
const ui = "font-[family-name:var(--font-ui)] text-[length:var(--text-body)] leading-[1.6]";
const link = "underline underline-offset-4 hover:text-[var(--color-accent)]";

/** /books/<slug>: the free page printed in each book. No sign-in, no email. */
export default async function BookPage({ params }: PageProps) {
  const book = getBook((await params).slug);
  if (!book) notFound();

  return (
    <div className="mx-auto max-w-4xl px-6 py-[var(--space-section)]">
      <PageHeader
        eyebrow={`From AI To Business · Book ${book.number}`}
        title={book.title}
        intro={book.subtitle}
      />
      <a href={book.worksheets.file} className="btn btn-primary mt-8" target="_blank" rel="noopener">
        <Download size={18} aria-hidden />
        {book.worksheets.label}
      </a>

      <section className="mt-14">
        <h2 className={h2}>Updates</h2>
        {book.updates.length ? (
          <ul className={`mt-4 space-y-2 ${ui} text-[var(--color-text-muted)]`}>
            {book.updates.map((u) => (
              <li key={`${u.on}-${u.text}`}>
                <strong className="text-[var(--color-text)]">{day(u.on)}:</strong> {u.text}
              </li>
            ))}
          </ul>
        ) : (
          <p className={`mt-4 ${ui} text-[var(--color-text-muted)]`}>
            The book was last checked on {day(book.checkedOn)}. No changes since then. When a tool moves a button or
            changes a price, the fix goes here.
          </p>
        )}
        {book.taxNote ? <p className={`mt-3 ${ui} text-[var(--color-text-muted)]`}>{book.taxNote}</p> : null}
      </section>

      <section className="mt-14">
        <h2 className={h2}>Current help and price pages</h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {book.links.map((g) => (
            <div key={g.group}>
              <h3 className="section-eyebrow">{g.group}</h3>
              <ul className={`mt-3 space-y-2 ${ui}`}>
                {g.items.map((i) => (
                  <li key={i.url}>
                    <a href={i.url} className={link} target="_blank" rel="noopener noreferrer">
                      {i.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className={h2}>Prompts by chapter</h2>
        <nav aria-label="Chapters" className="mt-4">
          <ul className={`space-y-1 ${ui}`}>
            {book.chapters.map((c) => (
              <li key={c.chapter}>
                <a href={`#chapter-${c.chapter}`} className={link}>
                  Chapter {c.chapter}: {c.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {book.chapters.map((c) => (
          <section key={c.chapter} id={`chapter-${c.chapter}`} className="mt-14 scroll-mt-24">
            <h3 className="text-2xl font-semibold text-[var(--color-text)]">
              Chapter {c.chapter}: {c.title}
            </h3>
            {c.prompts.map((p, i) => {
              const before = c.prompts[i - 1];
              return (
                <div key={`${p.title}-${i}`} className={before?.note === p.note ? "mt-3" : "mt-8"}>
                  {before?.title !== p.title ? (
                    <h4 className="font-[family-name:var(--font-ui)] text-lg font-semibold text-[var(--color-text)]">
                      {p.title}
                    </h4>
                  ) : null}
                  {before?.note !== p.note ? (
                    <p className={`mb-3 mt-1 ${ui} text-[var(--color-text-muted)]`}>{p.note}</p>
                  ) : null}
                  <PromptCard text={p.text} label={p.label} />
                </div>
              );
            })}
          </section>
        ))}
      </section>
    </div>
  );
}
