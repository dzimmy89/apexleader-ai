import { allLessons, getCourse, type LearnCourse, type LearnLesson } from "./catalog";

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
