import type { Viewer } from "@/lib/learn/gate";

/**
 * One free lesson, then an email. A visitor who is not signed in and has not
 * left an email reads the first lesson they open in full (usually the one a
 * link on X sent them to). Any other lesson shows its first section, then
 * asks for an email to keep reading. Crawlers and link previews carry no
 * cookie, so they always see the whole lesson.
 *
 * The cookie only remembers which lesson was the free one; it is a soft
 * meter, not a lock. Safe on the client.
 */
export const FREE_LESSON_COOKIE = "fatb_free_lesson";
export const FREE_LESSON_MAX_AGE_S = 180 * 24 * 60 * 60;

/** "open" or "email" (show the first section, then ask for an email). */
export function lessonReadLock(
  viewer: Pick<Viewer, "email" | "reader">,
  thisLesson: string,
  freeLesson: string | null | undefined
): "open" | "email" {
  if (viewer.email || viewer.reader) return "open";
  if (!freeLesson || freeLesson === thisLesson) return "open";
  return "email";
}

/** The free lesson's course and slug from the cookie value, or null. */
export function parseFreeLesson(value: string | null | undefined): { courseId: string; lessonSlug: string } | null {
  const m = /^([a-z0-9-]+)\/([a-z0-9-]+)$/.exec(value ? decodeURIComponent(value) : "");
  return m ? { courseId: m[1]!, lessonSlug: m[2]! } : null;
}
