/**
 * Links between lessons, the glossary, the paths and the level labels.
 *   npx tsx scripts/test-lesson-links.ts
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { allLessons, courseLevel, getCourse, getCoursesInOrder, getPlannerConfig, lessonLevel } from "../lib/learn/catalog";
import { readPiece } from "../lib/learn/content";
import { glossaryTerms, termsInLesson } from "../lib/learn/glossary";
import { lessonLinks, lessonPairs, lessonRefs, MAX_PAIRS, resolveLessonRef } from "../lib/learn/links";
import { getPaths, pathSteps } from "../lib/learn/paths";
import { buildCourseList, clampInputs } from "../lib/coaching/syllabus";
import { sitemapPaths } from "../app/sitemap";

const LEVELS = new Set(["starter", "core", "advanced"]);

function everyLesson() {
  return getCoursesInOrder().flatMap((course) =>
    allLessons(course).map((lesson) => ({ course, lesson, raw: readPiece(course.id, "lessons", lesson.slug) ?? "" }))
  );
}

describe("needs: and pairs: links", () => {
  it("resolves a ref by course id and lesson number", () => {
    const link = resolveLessonRef("github-for-founders/1");
    assert.equal(link?.href, `/university/github-for-founders/lessons/${allLessons(getCourse("github-for-founders")!).find((l) => l.number === 1)!.slug}`);
    assert.equal(resolveLessonRef("github-for-founders/0")?.lesson.slug, "lesson-00-a-filing-cabinet-with-history");
    assert.equal(resolveLessonRef("github-for-founders/99"), null);
    assert.equal(resolveLessonRef("no-such-course/1"), null);
    assert.equal(resolveLessonRef("github-for-founders"), null);
  });

  it("reads comma lists from front matter only", () => {
    const raw = "---\nmodule: 1\nneeds: claude-code/1, github-for-founders/1\n---\n\n# T\n\npairs: ai-sales/1\n";
    assert.deepEqual(lessonRefs(raw, "needs"), ["claude-code/1", "github-for-founders/1"]);
    assert.deepEqual(lessonRefs(raw, "pairs"), []);
  });

  it("every link in every lesson points to a real lesson, and never to itself", () => {
    let total = 0;
    for (const { course, lesson, raw } of everyLesson()) {
      for (const kind of ["needs", "pairs"] as const) {
        const refs = lessonRefs(raw, kind);
        assert.equal(lessonLinks(raw, kind).length, refs.length, `${course.id}/${lesson.number} ${kind}: ${refs.join(", ")}`);
        assert.ok(!refs.includes(`${course.id}/${lesson.number}`), `${course.id}/${lesson.number} links to itself`);
        assert.ok(refs.length <= 3, `${course.id}/${lesson.number} has more than 3 ${kind}`);
        total += refs.length;
      }
    }
    assert.ok(total >= 40, `expected the first pairings to be in place, found ${total} links`);
  });

  it("pairs run both ways, stay short, and leave no lesson without a link from another course", () => {
    const linked = new Set<string>();
    for (const { course, lesson } of everyLesson()) {
      const pairs = lessonPairs(course.id, lesson);
      assert.ok(pairs.length <= MAX_PAIRS, `${course.id}/${lesson.number} shows ${pairs.length} pairs`);
      for (const p of pairs) if (p.course.id !== course.id) linked.add(p.ref);
    }
    const alone = everyLesson().map(({ course, lesson }) => `${course.id}/${lesson.number}`).filter((ref) => !linked.has(ref));
    assert.deepEqual(alone, []);
  });

  it("a lesson never needs a lesson that comes later in an advanced course", () => {
    for (const { course, lesson, raw } of everyLesson()) {
      if (lessonLevel(course, lesson) === "advanced") continue;
      for (const need of lessonLinks(raw, "needs")) {
        assert.notEqual(lessonLevel(need.course, need.lesson), "advanced", `${course.id}/${lesson.number} needs advanced ${need.ref}`);
      }
    }
  });
});

describe("glossary", () => {
  const terms = glossaryTerms();

  it("has unique ids, in A to Z order, each with a short plain meaning", () => {
    assert.ok(terms.length >= 55);
    assert.equal(new Set(terms.map((t) => t.id)).size, terms.length);
    const names = terms.map((t) => t.term.toLowerCase());
    assert.deepEqual(names, [...names].sort());
    for (const t of terms) {
      assert.match(t.id, /^[a-z0-9-]+$/);
      const words = t.plain.split(/\s+/).length;
      assert.ok(words >= 6 && words <= 35, `${t.id}: ${words} words`);
      assert.ok(!t.plain.includes("—"), `${t.id}: no em-dashes`);
    }
  });

  it("finds the terms a lesson uses, whole words only, in reading order", () => {
    const found = termsInLesson("Open a pull request. Then merge it. An apiary is not an API. ```\nrepo\n```").map((t) => t.id);
    assert.deepEqual(found, ["pull-request", "merge", "api"]);
    assert.deepEqual(termsInLesson("Our project plan uses a PRINT shop."), []);
    assert.equal(termsInLesson("agent prompt skill API cloud repo GitHub merge model branch", 3).length, 3);
  });
});

describe("levels", () => {
  it("every course and lesson level is one of starter, core, advanced", () => {
    for (const course of getCoursesInOrder()) {
      assert.ok(LEVELS.has(courseLevel(course)), course.id);
      for (const lesson of allLessons(course)) assert.ok(LEVELS.has(lessonLevel(course, lesson)), `${course.id}/${lesson.number}`);
    }
    assert.equal(courseLevel(getCourse("cursor")!), "advanced");
    assert.equal(courseLevel(getCourse("claude-code")!), "core");
    const cc = getCourse("claude-code")!;
    assert.equal(lessonLevel(cc, allLessons(cc).find((l) => l.number === 5)!), "advanced");
  });

  it("a beginner's plan leaves the optional courses for later", () => {
    const later = getPlannerConfig().laterByLevel ?? {};
    for (const ids of Object.values(later)) for (const id of ids) assert.ok(getCourse(id), id);
    const inputs = clampInputs({ level: "new", focusStageIds: ["tool-mastery"], timelineWeeks: 104, hoursPerWeek: 40 });
    const { courseIds, laterCourseIds } = buildCourseList(inputs);
    assert.ok(courseIds.includes("claude-code") && courseIds.includes("github-for-founders"));
    for (const id of ["cursor", "codex", "t3-code", "agent-skills"]) {
      assert.ok(!courseIds.includes(id), `${id} is not in a beginner's main plan`);
      assert.ok(laterCourseIds.includes(id), `${id} is offered later`);
    }
    const advanced = buildCourseList(clampInputs({ level: "advanced", focusStageIds: ["tool-mastery"], timelineWeeks: 104, hoursPerWeek: 40 }));
    assert.ok(advanced.courseIds.includes("cursor"));
  });
});

describe("paths", () => {
  it("every step is a real lesson, and each path is short enough to finish", () => {
    const paths = getPaths();
    assert.equal(paths.length, 4);
    assert.equal(new Set(paths.map((p) => p.id)).size, paths.length);
    for (const p of paths) {
      assert.match(p.id, /^[a-z0-9-]+$/);
      assert.equal(pathSteps(p).length, p.steps.length, p.id);
      assert.ok(p.steps.length >= 5 && p.steps.length <= 10, p.id);
      assert.equal(new Set(p.steps.map((s) => s.ref)).size, p.steps.length, `${p.id} repeats a lesson`);
      for (const s of pathSteps(p)) assert.notEqual(lessonLevel(s.course, s.lesson), "advanced", `${p.id} sends a beginner to ${s.ref}`);
    }
  });

  it("the glossary and the paths are in the sitemap", () => {
    const paths = sitemapPaths();
    assert.ok(paths.includes("/university/glossary"));
    for (const p of getPaths()) assert.ok(paths.includes(`/university/paths/${p.id}`));
  });
});
