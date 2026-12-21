import type { MetadataRoute } from "next";
import { PORTFOLIO } from "@/content/portfolio";
import { allLessons, getCoursesInOrder } from "@/lib/learn/catalog";
import { getPaths } from "@/lib/learn/paths";
import { absoluteUrl } from "@/lib/seo/site-url";

const CORE_PATHS = [
  "/",
  "/about",
  "/university",
  "/coaching",
  "/plan",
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

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths().map((path) => ({ url: absoluteUrl(path) }));
}
