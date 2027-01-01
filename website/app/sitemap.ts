import type { MetadataRoute } from "next";
import { BOOKS } from "@/content/books";
import { PORTFOLIO } from "@/content/portfolio";
import { allLessons, getCoursesInOrder } from "@/lib/learn/catalog";
import { lessonUpdated } from "@/lib/learn/lesson-dates";
import { getPaths } from "@/lib/learn/paths";
import { absoluteUrl } from "@/lib/seo/site-url";

const CORE_PATHS = [
  "/",
  "/about",
  "/press",
  "/ai-tool-prices",
  "/university",
  "/coaching",
  "/plan",
  "/course",
  "/start",
  "/coaching/pay",
  "/portfolio",
  "/privacy",
  "/terms",
] as const;

function universityPaths(): string[] {
  const courses = getCoursesInOrder().flatMap((course) => [
    `/university/${course.id}`,
    ...allLessons(course).map((lesson) => `/university/${course.id}/lessons/${lesson.slug}`),
  ]);
  return ["/university/glossary", ...getPaths().map((p) => `/university/paths/${p.id}`), ...courses];
}

export function sitemapPaths(): string[] {
  return [...CORE_PATHS, ...BOOKS.map((b) => `/books/${b.slug}`), ...PORTFOLIO.map((b) => `/portfolio/${b.slug}`), ...universityPaths()];
}

/** The days we really know: when each lesson's text last changed, and the newest in each course. */
function lastModified(): Map<string, string> {
  const dates = new Map<string, string>();
  for (const course of getCoursesInOrder()) {
    const coursePath = `/university/${course.id}`;
    for (const lesson of allLessons(course)) {
      const day = lessonUpdated(course.id, lesson.slug);
      if (!day) continue;
      dates.set(`${coursePath}/lessons/${lesson.slug}`, day);
      if (day > (dates.get(coursePath) ?? "")) dates.set(coursePath, day);
    }
  }
  return dates;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const dates = lastModified();
  return sitemapPaths().map((path) => {
    const lastMod = dates.get(path);
    return { url: absoluteUrl(path), ...(lastMod ? { lastModified: lastMod } : {}) };
  });
}
