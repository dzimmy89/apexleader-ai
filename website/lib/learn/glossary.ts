import glossaryJson from "@/content/learn/glossary.json";

/**
 * The plain-English glossary (content/learn/glossary.json). Each term has
 * a one-line meaning and the spellings to look for in a lesson. Pure data,
 * so the lesson page, the glossary page and the tests share it.
 */
export interface GlossaryTerm {
  id: string;
  term: string;
  plain: string;
  /** Spellings found in lessons. One with a capital letter must match exactly; the rest ignore case. */
  match: string[];
}

const TERMS = (glossaryJson as { terms: GlossaryTerm[] }).terms;

export function glossaryTerms(): GlossaryTerm[] {
  return TERMS;
}

export const glossaryHref = (id: string) => `/university/glossary#${id}`;

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** The spellings to look for: the listed ones, plus the term itself when it is a single plain name. */
function spellings(t: GlossaryTerm): string[] {
  const own = /[()]| and /.test(t.term) ? [] : [/[A-Z]/.test(t.term.slice(1)) ? t.term : t.term.toLowerCase()];
  return [...new Set([...own, ...t.match])];
}

function firstIndex(text: string, t: GlossaryTerm): number {
  let best = -1;
  for (const s of spellings(t)) {
    const exact = /[A-Z]/.test(s);
    const re = new RegExp(`(?<![A-Za-z0-9_-])${escapeRe(s)}(?![A-Za-z0-9_-])`, exact ? "" : "i");
    const at = text.search(re);
    if (at >= 0 && (best < 0 || at < best)) best = at;
  }
  return best;
}

/** Prose only: no front matter, code blocks, figures or clips, where a term is data, not teaching. */
function prose(body: string): string {
  return body
    .replace(/^---\n[\s\S]*?\n---\n*/, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^:::(figure|video|infographic|interactive)[\s\S]*?^:::\s*$/gm, " ")
    .replace(/\]\([^)]*\)/g, "]");
}

/** Glossary terms a lesson uses, in the order they first appear. */
export function termsInLesson(body: string, max = 8): GlossaryTerm[] {
  const text = prose(body);
  return TERMS.map((t) => ({ t, at: firstIndex(text, t) }))
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at)
    .slice(0, max)
    .map((x) => x.t);
}
