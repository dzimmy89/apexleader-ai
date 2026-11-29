import { findLesson, findLessonByExercise, getCourse } from "@/lib/learn/catalog";

/**
 * The lesson a site path points at, for picking a lead's follow-up series:
 * /university/<course>/lessons/<slug>, /university/<course>/exercises/<slug>
 * (its lesson), or /university/<course> (the course's first lesson). Query
 * strings and hashes are ignored. Null for any other path.
 */
export function lessonFromPath(
  path: string | null | undefined
): { courseId: string; lessonSlug: string; title: string } | null {
  if (!path) return null;
  const clean = path.split(/[?#]/)[0]!.replace(/^\/r\/[A-Za-z0-9]+(?=\/)/, "");
  const m = /^\/university\/([a-z0-9-]+)(?:\/(lessons|exercises)\/([a-z0-9-]+))?\/?$/.exec(clean);
  if (!m) return null;
  const course = getCourse(m[1]!);
  if (!course) return null;
  const lesson =
    m[2] === "lessons"
      ? findLesson(course, m[3]!)?.lesson ?? null
      : m[2] === "exercises"
        ? findLessonByExercise(course, m[3]!)
        : course.modules[0]?.lessons[0] ?? null;
  return lesson ? { courseId: course.id, lessonSlug: lesson.slug, title: lesson.title } : null;
}

/**
 * Lead fields for someone who signs in from the library: the lesson they were
 * on (or came in through) picks their series, the same as the exercise gate.
 * With no lesson, the magnet is "university_signin", which gets the general
 * series on confirm.
 */
export function signinLeadMagnet(
  paths: Array<string | null | undefined>,
  nowIso: string
): { leadMagnet: string; lesson?: { courseId: string; lessonSlug: string; title: string; at: string } } {
  for (const p of paths) {
    const l = lessonFromPath(p);
    if (l) return { leadMagnet: `lesson:${l.courseId}/${l.lessonSlug}`, lesson: { ...l, at: nowIso } };
  }
  return { leadMagnet: "university_signin" };
}
