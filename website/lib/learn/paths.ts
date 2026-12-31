import pathsJson from "@/content/learn/paths.json";
import { resolveLessonRef, type LessonLink } from "./links";

/**
 * Short routes through the library for one goal (content/learn/paths.json).
 * A path borrows lessons from several courses, so a reader with one problem
 * does not have to work out the order themselves.
 */
export interface LearnPath {
  id: string;
  title: string;
  /** Who it is for, in their words. */
  for: string;
  /** What they can do at the end. */
  result: string;
  steps: { ref: string; why: string }[];
}

const PATHS = (pathsJson as { paths: LearnPath[] }).paths;

export function getPaths(): LearnPath[] {
  return PATHS;
}

export function getPath(id: string): LearnPath | null {
  return PATHS.find((p) => p.id === id) ?? null;
}

export function pathSteps(path: LearnPath): (LessonLink & { why: string })[] {
  return path.steps.flatMap((s) => {
    const link = resolveLessonRef(s.ref);
    return link ? [{ ...link, why: s.why }] : [];
  });
}

export function pathMinutes(path: LearnPath): number {
  return pathSteps(path).reduce((n, s) => n + s.lesson.minutes, 0);
}

/** The paths a lesson is a step on, with its place in each. */
export function pathsWithLesson(courseId: string, lessonNumber: number): { path: LearnPath; step: number }[] {
  const ref = `${courseId}/${lessonNumber}`;
  return PATHS.flatMap((path) => {
    const index = path.steps.findIndex((s) => s.ref === ref);
    return index < 0 ? [] : [{ path, step: index + 1 }];
  });
}
