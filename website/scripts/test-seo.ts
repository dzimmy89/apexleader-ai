import assert from "node:assert/strict";
import { describe, it } from "node:test";
import sitemap from "../app/sitemap";
import { factsCheckedMonth } from "../lib/learn/blocks";
import { allLessons, findLesson, getCourse, getCoursesInOrder } from "../lib/learn/catalog";
import { brandedTitle, lessonHeading, lessonTitle, MAX_TITLE, SEARCH_TITLES } from "../lib/seo/search-titles";

const LESSONS = getCoursesInOrder().flatMap((course) => allLessons(course).map((lesson) => ({ course, lesson })));

describe("search titles", () => {
  it("point at real lessons and fit in search results", () => {
    for (const [key, title] of Object.entries(SEARCH_TITLES)) {
      const [courseId, slug] = key.split("/") as [string, string];
      const course = getCourse(courseId);
      const found = course ? findLesson(course, slug) : null;
      assert.ok(course && found, key);
      assert.equal(lessonHeading(course, found.lesson), title);
      assert.ok(title.length <= MAX_TITLE, title);
    }
  });

  it("every lesson has its own title, short enough to show in full", () => {
    const titles = LESSONS.map(({ course, lesson }) => lessonTitle(course, lesson));
    assert.equal(new Set(titles).size, titles.length);
    assert.deepEqual(titles.filter((t) => t.length > MAX_TITLE), []);
  });

  it("adds the brand only when it fits", () => {
    assert.equal(brandedTitle("Deep Research"), "Deep Research | FromAItoBusiness");
    assert.equal(brandedTitle("x".repeat(60)), "x".repeat(60));
  });
});

describe("sitemap", () => {
  it("lists the course page and dates every lesson whose facts were checked", () => {
    const entries = sitemap();
    assert.ok(entries.some((e) => e.url.endsWith("/course")));
    assert.ok(entries.some((e) => e.url.includes("/lessons/") && e.lastModified));
    for (const e of entries.filter((x) => x.lastModified)) assert.match(String(e.lastModified), /^\d{4}-\d{2}-\d{2}$/);
  });

  it("reads the month only from front matter", () => {
    assert.equal(factsCheckedMonth("---\nmodule: 1\nchecked: 2026-12\n---\n# x"), "2026-12");
    assert.equal(factsCheckedMonth("---\nmodule: 1\n---\nchecked: 2026-12\n"), null);
  });
});
