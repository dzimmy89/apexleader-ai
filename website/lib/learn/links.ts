import { allLessons, getCourse, getCoursesInOrder, type LearnCourse, type LearnLesson } from "./catalog";
import { readPiece } from "./content";

/**
 * Links between lessons. A lesson's front matter can name the lessons to
 * read first (`needs:`) and the lessons that go well with it (`pairs:`),
 * each as `course-id/lesson-number`, separated by commas. Numbers, not
 * slugs, so a link survives a title change. scripts/test-lesson-links.ts
 * fails the build when one points nowhere.
 */
export type LinkKind = "needs" | "pairs";

export interface LessonLink {
  ref: string;
  course: LearnCourse;
  lesson: LearnLesson;
  href: string;
}

export function lessonRefs(raw: string, kind: LinkKind): string[] {
  const front = raw.match(/^---\n([\s\S]*?)\n---/);
  const line = front?.[1]!.match(new RegExp(`^${kind}:\\s*(.+)$`, "m"));
  if (!line) return [];
  return line[1]!
    .split(",")
    .map((r) => r.trim())
    .filter(Boolean);
}

export function resolveLessonRef(ref: string): LessonLink | null {
  const m = ref.match(/^([a-z0-9-]+)\/(\d+)$/);
  if (!m) return null;
  const course = getCourse(m[1]!);
  const lesson = course ? allLessons(course).find((l) => l.number === Number(m[2])) : undefined;
  if (!course || !lesson) return null;
  return { ref, course, lesson, href: `/university/${course.id}/lessons/${lesson.slug}` };
}

/** The lessons a lesson links to, skipping any that do not resolve. */
export function lessonLinks(raw: string, kind: LinkKind): LessonLink[] {
  return lessonRefs(raw, kind)
    .map(resolveLessonRef)
    .filter((l): l is LessonLink => !!l);
}

/** At most this many "Works well with" lessons, so the list stays a choice and not a menu. */
export const MAX_PAIRS = 4;

let namedBy: Map<string, string[]> | null = null;

/** For every lesson, the lessons that name it in their own `pairs:` line. */
function pairedFrom(): Map<string, string[]> {
  if (namedBy) return namedBy;
  const map = new Map<string, string[]>();
  for (const course of getCoursesInOrder()) {
    for (const lesson of allLessons(course)) {
      const from = `${course.id}/${lesson.number}`;
      for (const to of lessonRefs(readPiece(course.id, "lessons", lesson.slug) ?? "", "pairs")) {
        map.set(to, [...(map.get(to) ?? []), from]);
      }
    }
  }
  namedBy = map;
  return map;
}

/**
 * The lessons that go with this one, in both directions: the ones it names,
 * then the ones that name it. Lessons few others link to come first, so none
 * is left without a way in from another course.
 */
export function lessonPairs(courseId: string, lesson: LearnLesson): LessonLink[] {
  const named = pairedFrom();
  const own = lessonRefs(readPiece(courseId, "lessons", lesson.slug) ?? "", "pairs");
  const back = (named.get(`${courseId}/${lesson.number}`) ?? [])
    .filter((ref) => !own.includes(ref))
    .sort((a, b) => (named.get(a)?.length ?? 0) - (named.get(b)?.length ?? 0));
  return [...own, ...back]
    .slice(0, MAX_PAIRS)
    .map(resolveLessonRef)
    .filter((l): l is LessonLink => !!l);
}
