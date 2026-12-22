import { allLessons, getCoursesInOrder, type LearnCourse, type LearnLesson } from "@/lib/learn/catalog";
import { BRAND } from "@/lib/brand";

/** Past this many characters search results cut a title off. */
export const MAX_TITLE = 65;

/**
 * Lessons whose page title is written the way an owner would search for it.
 * The course outline keeps the short name. Keys are "courseId/lessonSlug".
 */
export const SEARCH_TITLES: Readonly<Record<string, string>> = {
  "ai-accounting/lesson-03-invoices-and-collections": "How to use Claude for invoices and late payments",
  "ai-accounting/lesson-00-shoebox-to-spreadsheet": "How to turn receipts into a spreadsheet with Claude",
  "ai-accounting/lesson-04-a-90-day-cash-flow-forecast": "How to build a 90-day cash flow forecast with AI",
  "claude-for-founders/lesson-05-cowork-a-clerk-in-your-folders": "How to set up Claude Cowork for a small business",
  "ai-basics/lesson-02-set-up-claude-in-10-minutes": "How to set up Claude for your business in 10 minutes",
  "one-person-company/lesson-02-pick-your-stack-at-20-100-and-300-a-month": "AI tools for a one-person business: $20, $100 and $300 a month",
};

/** The title a lesson page shows, on the page and in search results. */
export function lessonHeading(course: LearnCourse, lesson: LearnLesson): string {
  return SEARCH_TITLES[`${course.id}/${lesson.slug}`] ?? lesson.title;
}

/** Adds the brand name only when the whole title still fits. */
export function brandedTitle(title: string): string {
  const full = `${title} | ${BRAND.name}`;
  return full.length <= MAX_TITLE ? full : title;
}

let repeated: Set<string> | null = null;

/** Titles used in more than one course need the course name to tell them apart. */
function repeatedTitles(): Set<string> {
  if (!repeated) {
    const seen = new Set<string>();
    repeated = new Set();
    for (const course of getCoursesInOrder()) {
      for (const lesson of allLessons(course)) {
        if (seen.has(lesson.title)) repeated.add(lesson.title);
        seen.add(lesson.title);
      }
    }
  }
  return repeated;
}

export function lessonTitle(course: LearnCourse, lesson: LearnLesson): string {
  const heading = lessonHeading(course, lesson);
  return brandedTitle(repeatedTitles().has(heading) ? `${heading} (${course.title})` : heading);
}
