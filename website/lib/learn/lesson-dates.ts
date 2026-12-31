import dates from "@/content/learn/lesson-dates.json";

/**
 * The day each lesson's text last really changed, as "2026-12-31". Search
 * engines read it from the sitemap and the page's structured data, so change
 * a date only when that lesson's own text changes. Keys are "courseId/lessonSlug".
 */
const DATES = dates as Record<string, string>;

export function lessonUpdated(courseId: string, lessonSlug: string): string | null {
  return DATES[`${courseId}/${lessonSlug}`] ?? null;
}
