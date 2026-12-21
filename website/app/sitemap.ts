import type { MetadataRoute } from "next";
import { PORTFOLIO } from "@/content/portfolio";
import { allLessons, getCoursesInOrder } from "@/lib/learn/catalog";
import { factsCheckedMonth } from "@/lib/learn/blocks";
import { readPiece } from "@/lib/learn/content";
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
  return [...CORE_PATHS, ...PORTFOLIO.map((b) => `/portfolio/${b.slug}`), ...universityPaths()];
}

/** The months we really know: when each lesson's facts were checked, and the newest in each course. */
function lastModified(): Map<string, string> {
  const dates = new Map<string, string>();
  for (const course of getCoursesInOrder()) {
    const coursePath = `/university/${course.id}`;
    for (const lesson of allLessons(course)) {
      const month = factsCheckedMonth(readPiece(course.id, "lessons", lesson.slug) ?? "");
      if (!month) continue;
      dates.set(`${coursePath}/lessons/${lesson.slug}`, month);
      if (month > (dates.get(coursePath) ?? "")) dates.set(coursePath, month);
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
