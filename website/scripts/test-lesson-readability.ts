/**
 * Reading level of the lessons (content/learn/LESSON-RULES.md).
 *   npx tsx scripts/test-lesson-readability.ts
 * Lessons on `template: v3` must meet the limits. Older lessons are only
 * reported, so the list shows what is left to rewrite.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { allLessons, getCoursesInOrder, lessonLevel } from "../lib/learn/catalog";
import { readPiece } from "../lib/learn/content";
import { lessonTemplate, readability, syllables, v3ExerciseProblems, v3Problems } from "../lib/learn/readability";

describe("readability", () => {
  it("counts syllables well enough", () => {
    assert.equal(syllables("cat"), 1);
    assert.equal(syllables("invoice"), 2);
    assert.equal(syllables("customer"), 3);
    assert.equal(syllables("automation"), 4);
  });

  it("grades plain writing low and dense writing high", () => {
    const plain = readability("You send the quote. The customer reads it. They call you back. You book the job.");
    const dense = readability(
      "Organizations implementing autonomous orchestration infrastructure frequently underestimate the considerable operational complexity associated with continuous integration, particularly regarding credential administration responsibilities."
    );
    assert.ok(plain.grade < 4, `plain ${plain.grade}`);
    assert.ok(dense.grade > 16, `dense ${dense.grade}`);
  });

  it("ignores code, figures and front matter", () => {
    const r = readability("---\nmodule: 1\n---\n\n# Title\n\nOne short line.\n\n```\nnpm install extraordinarily-complicated-dependency\n```\n\n:::figure\ntitle: Sophisticated infrastructure\n:::\n");
    assert.equal(r.words, 3);
  });

  const good = [
    "---\nmodule: 1\ntemplate: v3\nchecked: 2026-12\n---\n\n# Lesson 0: A page\n",
    "## Before you start\n\nYou need a laptop and ten minutes.\n",
    "## Make the page\n\n1. Open Claude.\n2. Type what you want.\n\nYou should see a page.\n",
    "## If it goes wrong\n\nClose the app and open it again.\n",
  ].join("\n");

  it("passes a v3 lesson that follows the rules, and names what a bad one breaks", () => {
    assert.deepEqual(v3Problems(good, "starter"), []);
    const bad = good.replace("## If it goes wrong", "## Notes").replace("Open Claude.", "Open the terminal, make a branch, commit, open a pull request and merge the repo.");
    const problems = v3Problems(bad, "starter").join("; ");
    assert.match(problems, /glossary words/);
    assert.match(problems, /If it goes wrong/);
  });

  it("every v3 lesson meets the limits in LESSON-RULES.md", () => {
    let v3 = 0;
    const waiting: number[] = [];
    for (const course of getCoursesInOrder()) {
      for (const lesson of allLessons(course)) {
        const raw = readPiece(course.id, "lessons", lesson.slug);
        if (!raw) continue;
        if (lessonTemplate(raw) !== "v3") {
          waiting.push(readability(raw).grade);
          continue;
        }
        v3 += 1;
        const problems = v3Problems(raw, lessonLevel(course, lesson));
        assert.deepEqual(problems, [], `${course.id}/${lesson.number} ${problems.join("; ")}`);
      }
    }
    const avg = waiting.length ? (waiting.reduce((a, b) => a + b, 0) / waiting.length).toFixed(1) : "n/a";
    console.log(`  v3 lessons checked: ${v3}. Lessons still on the old template: ${waiting.length}, average grade ${avg}.`);
  });

  it("every v3 exercise meets the exercise limits", () => {
    let v3 = 0;
    let waiting = 0;
    for (const course of getCoursesInOrder()) {
      for (const lesson of allLessons(course)) {
        if (!lesson.exercise) continue;
        const raw = readPiece(course.id, "exercises", lesson.exercise);
        if (!raw) continue;
        if (lessonTemplate(raw) !== "v3") {
          waiting += 1;
          continue;
        }
        v3 += 1;
        const problems = v3ExerciseProblems(raw, lessonLevel(course, lesson));
        assert.deepEqual(problems, [], `${course.id}/exercise ${lesson.number} ${problems.join("; ")}`);
      }
    }
    console.log(`  v3 exercises checked: ${v3}. Exercises still on the old template: ${waiting}.`);
  });
});
