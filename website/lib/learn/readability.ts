import { termsInLesson } from "./glossary";

/**
 * How hard a lesson is to read. The numbers are rough, but they move the
 * right way: shorter sentences and shorter words bring the grade down.
 * content/learn/LESSON-RULES.md sets the limits; scripts/test-lesson-readability.ts
 * holds every `template: v3` lesson to them.
 */
export interface Readability {
  words: number;
  sentences: number;
  /** Flesch-Kincaid US school grade. 8 is the target for a lesson. */
  grade: number;
}

/** The sentences a reader reads: no front matter, code, figures, clips, tables or quiz blocks. */
export function lessonProse(raw: string): string {
  return raw
    .replace(/^---\n[\s\S]*?\n---\n*/, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^:::(figure|video|infographic|interactive|checkpoint)[\s\S]*?^:::\s*$/gm, " ")
    .replace(/^:::.*$/gm, " ")
    .replace(/^\|.*\|\s*$/gm, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`[^`]*`/g, "code")
    .replace(/https?:\/\/\S+/g, "link")
    // Headings stay out: they are labels, and their short length would flatter the grade.
    .replace(/^#+\s+.*$/gm, " ")
    // A list item counts as a sentence of its own.
    .replace(/^\s*(?:[-*]|\d+\.)\s+(.*?)[.:;]?\s*$/gm, "$1.")
    .replace(/[*_>#]/g, " ");
}

export function syllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 1;
  if (w.length <= 3) return 1;
  const groups = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "").match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

export function readability(raw: string): Readability {
  const text = lessonProse(raw);
  const sentences = text.split(/[.!?]+(?:\s|$)/).filter((s) => /[A-Za-z]/.test(s)).length || 1;
  const words = text.match(/[A-Za-z0-9$%'’-]*[A-Za-z0-9][A-Za-z0-9$%'’-]*/g) ?? [];
  const count = words.length || 1;
  const syl = words.reduce((n, w) => n + syllables(w), 0);
  const grade = 0.39 * (count / sentences) + 11.8 * (syl / count) - 15.59;
  return { words: words.length, sentences, grade: Math.round(grade * 10) / 10 };
}

/**
 * Limits for a `template: v3` lesson. Grade and length are the easy part.
 * The word count and the two fixed boxes are what keep a lesson followable
 * for someone who has never used the tool.
 */
export const V3_LIMITS = { grade: 8, words: 1400, glossaryTerms: { starter: 4, core: 8, advanced: 12 } } as const;

/** What a v3 lesson still breaks, as sentences for the author. Empty when it passes. */
export function v3Problems(raw: string, level: "starter" | "core" | "advanced"): string[] {
  const out: string[] = [];
  const r = readability(raw);
  if (r.grade > V3_LIMITS.grade) out.push(`reads at grade ${r.grade}; the limit is ${V3_LIMITS.grade}`);
  if (r.words > V3_LIMITS.words) out.push(`has ${r.words} words; the limit is ${V3_LIMITS.words}`);
  const terms = termsInLesson(raw, 100);
  const max = V3_LIMITS.glossaryTerms[level];
  // A lesson whose whole job is to teach the words says so with `teaches_words: true`.
  const teachesWords = /^teaches_words:\s*true\s*$/m.test(raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "");
  if (terms.length > max && !teachesWords) out.push(`uses ${terms.length} glossary words (${terms.map((t) => t.term).join(", ")}); a ${level} lesson may use ${max}`);
  if (!/^## Before you start\s*$/m.test(raw)) out.push('has no "## Before you start" section');
  if (!/^## If it goes wrong\s*$/m.test(raw)) out.push('has no "## If it goes wrong" section');
  if (!/^checked: 20\d\d-\d\d$/m.test(raw)) out.push("has no checked: date");
  return out;
}

/**
 * What a `template: v3` exercise still breaks. An exercise is shorter than a
 * lesson and has no "Before you start" box: its "You'll need" line does that job.
 */
export function v3ExerciseProblems(raw: string, level: "starter" | "core" | "advanced"): string[] {
  const out: string[] = [];
  const r = readability(raw);
  if (r.grade > V3_LIMITS.grade) out.push(`reads at grade ${r.grade}; the limit is ${V3_LIMITS.grade}`);
  // The warm-up question and the coaching box may use more words: one is a quiz, the other is extra.
  const core = raw.replace(/^:::(checkpoint|coached)[\s\S]*?^:::\s*$/gm, " ");
  const terms = termsInLesson(core, 100);
  const max = V3_LIMITS.glossaryTerms[level];
  const teachesWords = /^teaches_words:\s*true\s*$/m.test(raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "");
  if (terms.length > max && !teachesWords) out.push(`uses ${terms.length} glossary words (${terms.map((t) => t.term).join(", ")}); a ${level} exercise may use ${max}`);
  if (!/^\*\*Time:\*\* .+You'll need:.+$/m.test(raw)) out.push('has no "**Time:** ... You\'ll need: ..." line');
  if (!/^## Done when\s*$/m.test(raw)) out.push('has no "## Done when" section');
  if (!/^:::example\s*$/m.test(raw) && !/^id: result\s*$/m.test(raw)) out.push("shows no example: add an :::example block or a figure with id result");
  return out;
}

export function lessonTemplate(raw: string): string | null {
  const front = raw.match(/^---\n([\s\S]*?)\n---/);
  return front?.[1]!.match(/^template:\s*(\S+)\s*$/m)?.[1] ?? null;
}
