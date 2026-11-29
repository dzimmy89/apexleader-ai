/**
 * The printable cheat sheet for a lesson: its key concept, every live
 * :::figure, and its takeaways, in page order. Readers get it as a page they
 * save as a PDF; everyone else gets the email form first (source
 * lesson_cheatsheet).
 */
const KEEP = new Set(["key-concept", "figure", "takeaways"]);

/** Top-level blocks worth keeping, as markdown the lesson renderer reads. */
export function cheatSheetBody(body: string): string {
  const out: string[] = [];
  const re = /^:::([a-z-]+)[^\n]*\n([\s\S]*?)\n:::[ \t]*$/gm;
  for (const m of body.matchAll(re)) {
    if (KEEP.has(m[1]!)) out.push(`:::${m[1]}\n${m[2]}\n:::`);
  }
  return out.join("\n\n");
}

/** How many live figures a lesson has; no figures, no cheat sheet. */
export function cheatSheetFigureCount(body: string): number {
  return [...body.matchAll(/^:::figure[ \t]*$/gm)].length;
}

export function cheatSheetHref(courseId: string, lessonSlug: string): string {
  return `/university/${courseId}/lessons/${lessonSlug}/cheat-sheet`;
}
