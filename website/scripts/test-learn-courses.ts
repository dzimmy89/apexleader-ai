import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  allLessons,
  courseOutline,
  getCourse,
  getCoursesInOrder,
  getStages,
  isFreeCourse,
  lessonByLegacySlug,
} from "../lib/learn/catalog";
import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  gradeQuiz,
  lessonBody,
  lessonSections,
  parseCheckpoint,
  parseQuiz,
  plainHeading,
  previewBody,
  sectionId,
  splitBlocks,
} from "../lib/learn/blocks";
import { LessonBody } from "../components/learn/LessonBody";
import { readPiece } from "../lib/learn/content";
import { signLearnVideoSlots, withoutLearnVideoSlots } from "../lib/learn/video-urls";
import { canPlayClips, courseLock, exerciseLock } from "../lib/learn/gate";
import { formatPhone, normalizePhone } from "../lib/phone";
import { safeNextPath } from "../lib/account/login";
import { grantIsLive, readAccount } from "../lib/account/access";

// tsx compiles the site's JSX with the classic runtime, which expects a global React.
(globalThis as { React?: typeof React }).React = React;

const PUBLIC = path.join(__dirname, "..", "public");

describe("Learn catalog", () => {
  it("has the full library: 6 stages, 20 courses, 119 lessons with exercises and 24 quizzes", () => {
    const stages = getStages();
    assert.equal(stages.length, 6);
    const courses = getCoursesInOrder();
    assert.equal(courses.length, 20);
    const lessons = courses.flatMap((c) => allLessons(c));
    assert.equal(lessons.length, 119);
    assert.equal(lessons.filter((l) => l.exercise).length, 119);
    assert.equal(courses.flatMap((c) => c.modules).filter((m) => m.quiz).length, 24);
  });

  it("keeps the catalog consistent: stage numbers, course stage ids, lesson counts and prerequisites", () => {
    const stages = getStages();
    const ids = new Set(stages.map((s) => s.id));
    stages.forEach((stage, i) => {
      assert.equal(stage.number, i + 1, stage.id);
      for (const pre of stage.prereqs) {
        assert.ok(ids.has(pre), `${stage.id} builds on unknown stage ${pre}`);
        assert.ok(stages.findIndex((s) => s.id === pre) < i, `${stage.id} builds on a later stage ${pre}`);
      }
      for (const id of stage.courseIds) {
        const course = getCourse(id);
        assert.ok(course, id);
        assert.equal(course!.stageId, stage.id, id);
        assert.equal(course!.stageNumber, stage.number, id);
        assert.equal(course!.lessonCount, allLessons(course!).length, id);
      }
    });
  });

  it("makes only the stages marked free open with a sign-in", () => {
    const free = getCoursesInOrder().filter(isFreeCourse).map((c) => c.id);
    assert.deepEqual(free, getStages().filter((s) => s.free).flatMap((s) => s.courseIds));
  });

  it("maps a lesson-NN- slug to the lesson with the same number", () => {
    const course = getCourse("one-person-company")!;
    assert.equal(lessonByLegacySlug(course, "lesson-02-an-old-title")?.number, 2);
    assert.equal(lessonByLegacySlug(course, "not-a-lesson"), null);
  });
});

describe("Learn content files", () => {
  const courses = getCoursesInOrder();

  it("has every lesson, exercise and quiz on disk, with no brand words", () => {
    for (const course of courses) {
      for (const lesson of allLessons(course)) {
        for (const [kind, slug] of [["lessons", lesson.slug], ["exercises", lesson.exercise!]] as const) {
          const md = readPiece(course.id, kind, slug);
          assert.ok(md, `${course.id}/${kind}/${slug}`);
          assert.doesNotMatch(md!, /\bThe Node\b|thenode|Node Membership/, `${course.id}/${slug} names The Node`);
        }
      }
    }
  });

  it("points every infographic at a figure that exists", () => {
    let figures = 0;
    for (const course of courses) {
      for (const lesson of allLessons(course)) {
        for (const [kind, slug] of [["lessons", lesson.slug], ["exercises", lesson.exercise!]] as const) {
          for (const seg of splitBlocks(lessonBody(readPiece(course.id, kind, slug)!).body)) {
            if (seg.type !== "infographic") continue;
            figures++;
            assert.ok(seg.id && seg.title && seg.alt, `${course.id}/${slug}: an infographic slot needs id, title and alt`);
            if (!seg.image) continue; // still in production
            assert.match(seg.image, /^\/learn\/figures\//);
            assert.ok(fs.existsSync(path.join(PUBLIC, seg.image)), seg.image);
          }
        }
      }
    }
    assert.ok(figures >= 0);
  });

  it("gives every video slot an id, a kind, a status and clip paths under the course", () => {
    for (const course of courses) {
      for (const lesson of allLessons(course)) {
        for (const [kind, slug] of [["lessons", lesson.slug], ["exercises", lesson.exercise!]] as const) {
          const md = readPiece(course.id, kind, slug)!;
          for (const m of md.matchAll(/^:::video[ \t]*\n([\s\S]*?)^:::[ \t]*$/gm)) {
            const f = Object.fromEntries(
              m[1]!.split("\n").map((l) => l.match(/^([a-z-]+):\s?(.*)$/)).filter(Boolean).map((x) => [x![1], x![2]!.trim()])
            );
            const where = `${course.id}/${slug} ${f.id ?? "(no id)"}`;
            assert.ok(f.id, `${where}: needs an id`);
            assert.ok(["overview", "inline", "exercise-setup", "exercise-reveal"].includes(f.kind), `${where}: kind`);
            assert.ok(["ready", "paused"].includes(f.status), `${where}: status is ready or paused`);
            for (const key of ["src", "captions", "poster"]) {
              if (f[key]) assert.match(f[key], new RegExp(`^/learn/video/${course.id}/[a-z0-9-]+\\.(mp4|webm|vtt|jpe?g|png|webp)$`), `${where}: ${key}`);
            }
            if (f.status === "ready") assert.ok(f.src && f.captions && f.poster && f.transcript, `${where}: a ready clip needs src, captions, poster and transcript`);
          }
        }
      }
    }
  });

  it("parses every quiz into questions with a valid answer", () => {
    for (const course of courses) {
      for (const mod of course.modules) {
        if (!mod.quiz) continue;
        const quiz = parseQuiz(readPiece(course.id, "quizzes", mod.quiz)!);
        assert.ok(quiz.questions.length >= 2, `${course.id}/${mod.quiz}`);
        for (const q of quiz.questions) {
          assert.ok(q.options.some((o) => o.letter === q.answer), `${course.id}/${mod.quiz} Q${q.number}`);
        }
      }
    }
  });

  it("gives every exercise one coached block for 1-on-1 clients", () => {
    for (const course of courses) {
      for (const lesson of allLessons(course)) {
        const segs = splitBlocks(lessonBody(readPiece(course.id, "exercises", lesson.exercise!)!).body);
        assert.equal(segs.filter((s) => s.type === "coached").length, 1, `${course.id}/${lesson.exercise}`);
      }
    }
  });

  it("parses checkpoints with exactly one right answer, at least one per exercise", () => {
    for (const course of courses) {
      for (const lesson of allLessons(course)) {
        for (const [kind, slug] of [["lessons", lesson.slug], ["exercises", lesson.exercise!]] as const) {
          let count = 0;
          for (const seg of splitBlocks(lessonBody(readPiece(course.id, kind, slug)!).body)) {
            if (seg.type !== "checkpoint") continue;
            for (const q of seg.questions) {
              count++;
              assert.equal(q.options.filter((o) => o.correct).length, 1, `${course.id}/${slug}: ${q.question}`);
            }
          }
          if (kind === "exercises") assert.ok(count >= 1, `${course.id}/${slug} has no checkpoint`);
        }
      }
    }
  });
});

describe("Learn blocks", () => {
  const sample = [
    "# Lesson 1: Test",
    "",
    "Intro.",
    "",
    ":::key-concept",
    "Money does three jobs.",
    ":::",
    "",
    "## First",
    "",
    "Text.",
    "",
    ":::checkpoint",
    "Q: Pick b",
    "- [ ] a",
    "- [x] b",
    "Why: Because.",
    ":::",
    "",
    "## Second",
    "",
    "Hidden.",
  ].join("\n");

  it("splits markdown and blocks", () => {
    const { title, body } = lessonBody(sample);
    assert.equal(title, "Lesson 1: Test");
    const kinds = splitBlocks(body).map((s) => s.type);
    assert.deepEqual(kinds, ["markdown", "callout", "markdown", "checkpoint", "markdown"]);
  });

  it("cuts the preview before the second section", () => {
    const preview = previewBody(lessonBody(sample).body);
    assert.match(preview, /## First/);
    assert.doesNotMatch(preview, /Hidden/);
  });

  it("reads checkpoint answers", () => {
    const [q] = parseCheckpoint("Q: Pick b\n- [ ] a\n- [x] b\nWhy: Because.");
    assert.equal(q!.options[1]!.correct, true);
    assert.equal(q!.why, "Because.");
  });

  it("shows coached work only to coaching clients", () => {
    const body = "Steps.\n\n:::coached\nDo it on **your** business.\n:::";
    assert.deepEqual(
      splitBlocks(body).map((s) => s.type),
      ["markdown", "coached"]
    );
    const member = renderToStaticMarkup(createElement(LessonBody, { body }));
    assert.doesNotMatch(member, /your<\/strong> business/);
    assert.match(member, /See coaching/);
    const client = renderToStaticMarkup(createElement(LessonBody, { body, showCoached: true }));
    assert.match(client, /your<\/strong> business/);
  });

  it("plays ready clips, drops paused ones and keeps exercise examples closed", () => {
    const body = [
      ":::video",
      "id: as-l1-overview",
      "kind: overview",
      "status: ready",
      "src: /learn/video/ai-sales/as-l1-overview.mp4",
      "captions: /learn/video/ai-sales/as-l1-overview.vtt",
      "poster: /learn/video/ai-sales/as-l1-overview.jpg",
      "transcript: Thirty businesses beat five thousand names.",
      ":::",
      "",
      ":::video",
      "id: as-l1-scoring",
      "kind: inline",
      "status: paused",
      "src: /learn/video/ai-sales/as-l1-scoring.mp4",
      ":::",
      "",
      ":::infographic",
      "id: fig-1",
      "title: The five-part profile",
      "alt: Who, where, size, pain and disqualifier.",
      ":::",
      "",
      ":::example",
      "title: See an example result",
      "Here is a finished list.",
      "",
      ":::video",
      "id: as-ex1-reveal",
      "kind: exercise-reveal",
      "status: ready",
      "src: /learn/video/ai-sales/as-ex1-reveal.mp4",
      "captions: /learn/video/ai-sales/as-ex1-reveal.vtt",
      "poster: /learn/video/ai-sales/as-ex1-reveal.jpg",
      ":::",
      "",
      "## Inside the example",
      ":::",
      "",
      "## After",
    ].join("\n");
    const segs = splitBlocks(body);
    assert.deepEqual(segs.map((s) => s.type), ["video", "infographic", "example", "markdown"]);
    const example = segs[2] as Extract<(typeof segs)[number], { type: "example" }>;
    assert.deepEqual(example.segments.map((s) => s.type), ["markdown", "video", "markdown"]);
    assert.deepEqual(lessonSections(body).map((s) => s.title), ["After"]);
    const html = renderToStaticMarkup(createElement(LessonBody, { body }));
    assert.match(html, /<video[^>]*poster="\/learn\/video\/ai-sales\/as-l1-overview.jpg"/);
    assert.match(html, /<track[^>]*src="\/learn\/video\/ai-sales\/as-l1-overview.vtt"/);
    assert.match(html, /Read the transcript/);
    assert.doesNotMatch(html, /as-l1-scoring/);
    assert.match(html, /Infographic in production/);
    assert.match(html, /<details class="lesson-example[^"]*"><summary[^>]*>See an example result<\/summary>/);
    assert.match(html, /as-ex1-reveal\.mp4/);
  });

  it("signs clip links for readers and strips them from previews", async () => {
    const body = ":::video\nid: x\nkind: overview\nstatus: ready\nsrc: /learn/video/ai-sales/x.mp4\ncaptions: /learn/video/ai-sales/x.vtt\nposter: /learn/video/ai-sales/x.jpg\n:::\n\nText.";
    const signed = await signLearnVideoSlots(body, async (p) => `https://signed.example/${p}?sig=1`);
    assert.match(signed, /src: https:\/\/signed\.example\/learn\/video\/ai-sales\/x\.mp4\?sig=1/);
    assert.match(signed, /captions: https:\/\/signed\.example\/learn\/video\/ai-sales\/x\.vtt\?sig=1/);
    const html = renderToStaticMarkup(createElement(LessonBody, { body: signed }));
    assert.match(html, /crossorigin="anonymous"/i);
    assert.equal(withoutLearnVideoSlots(body).trim(), "Text.");
  });

  it("grades quizzes, counting blanks as wrong", () => {
    const qs = [
      { number: 1, question: "", options: [], answer: "A", explanation: "" },
      { number: 2, question: "", options: [], answer: "C", explanation: "" },
    ];
    assert.deepEqual(gradeQuiz(qs, { "1": "A" }), { correct: 1, total: 2, score: 50 });
  });
});

describe("Lesson viewer panels", () => {
  it("lists every lesson, exercise and quiz of a course in reading order", () => {
    for (const course of getCoursesInOrder()) {
      const items = courseOutline(course).flatMap((m) => m.items);
      const lessons = allLessons(course);
      assert.equal(items.filter((i) => i.kind === "lesson").length, lessons.length, course.id);
      assert.equal(items.filter((i) => i.kind === "exercise").length, lessons.filter((l) => l.exercise).length, course.id);
      assert.equal(items.filter((i) => i.kind === "quiz").length, course.modules.filter((m) => m.quiz).length, course.id);
      for (const item of items) {
        const kind = item.kind === "lesson" ? "lessons" : item.kind === "exercise" ? "exercises" : "quizzes";
        assert.ok(readPiece(course.id, kind, item.slug), `${course.id} ${item.kind} ${item.slug}`);
      }
    }
    const money = courseOutline(getCourse("one-person-company")!);
    assert.deepEqual(
      money[0]!.items.slice(0, 3).map((i) => i.kind),
      ["lesson", "exercise", "lesson"]
    );
    assert.equal(money[0]!.items.at(-1)!.kind, "quiz");
  });

  it("turns headings into stable anchors", () => {
    assert.equal(sectionId("What you'll be able to do"), "what-youll-be-able-to-do");
    assert.equal(sectionId("APR and APY"), "apr-and-apy");
    assert.equal(sectionId("The long-run spread size, σ_eq"), "the-long-run-spread-size-eq");
    assert.equal(plainHeading("The **real** [cost](https://x.y) of `gas`"), "The real cost of gas");
    assert.deepEqual(
      lessonSections("Intro\n\n## One\n\n```\n## not a heading\n```\n\n:::takeaways\n## inside\n:::\n\n### Sub\n\n## Two"),
      [
        { id: "one", title: "One", level: 2 },
        { id: "sub", title: "Sub", level: 3 },
        { id: "two", title: "Two", level: 2 },
      ]
    );
  });

  // The right panel links to ids the renderer must produce, in every course.
  it("gives every lesson and exercise sections whose anchors exist on the rendered page", () => {
    let files = 0;
    for (const course of getCoursesInOrder()) {
      for (const l of allLessons(course)) {
        const pieces: ["lessons" | "exercises", string][] = [["lessons", l.slug]];
        if (l.exercise) pieces.push(["exercises", l.exercise]);
        for (const [kind, slug] of pieces) {
          const { body } = lessonBody(readPiece(course.id, kind, slug)!);
          const sections = lessonSections(body);
          const label = `${course.id}/${kind}/${slug}`;
          assert.ok(sections.length >= 3, `${label} has ${sections.length} sections`);
          assert.equal(new Set(sections.map((s) => s.id)).size, sections.length, `${label} repeats a section id`);
          const html = renderToStaticMarkup(createElement(LessonBody, { body }));
          for (const s of sections) assert.ok(html.includes(`id="${s.id}"`), `${label} has no heading #${s.id}`);
          files++;
        }
      }
    }
    assert.equal(files, 238);
  });
});

describe("Access", () => {
  const free = getCourse(getStages()[0]!.courseIds[0]!)!;
  const paid = getCourse(getStages().find((s) => !s.free)!.courseIds[0]!)!;
  const access = (has: boolean) => ({ email: "a@b.co", hasMembership: has, isCoachingClient: false, hasCourseAccess: has, grants: [], emails: ["a@b.co"], clientEmail: null });

  it("asks visitors to sign in for free stages and to become a client for the rest", () => {
    assert.equal(courseLock(free, { email: null, access: null }), "sign-in");
    assert.equal(courseLock(paid, { email: null, access: null }), "members");
    assert.equal(courseLock(free, { email: "a@b.co", access: access(false) }), "open");
    assert.equal(courseLock(paid, { email: "a@b.co", access: access(false) }), "members");
    assert.equal(courseLock(paid, { email: "a@b.co", access: access(true) }), "open");
  });

  it("opens exercises to accounts with access and to readers who passed the email gate", () => {
    const reader = { email: "r@b.co" };
    assert.equal(exerciseLock(free, { email: null, access: null }), "gate");
    assert.equal(exerciseLock(paid, { email: null, access: null }), "gate");
    assert.equal(exerciseLock(free, { email: null, access: null, reader }), "open");
    assert.equal(exerciseLock(paid, { email: null, access: null, reader }), "open");
    assert.equal(exerciseLock(free, { email: "a@b.co", access: access(false) }), "open");
    assert.equal(exerciseLock(paid, { email: "a@b.co", access: access(false) }), "gate");
    assert.equal(exerciseLock(paid, { email: "a@b.co", access: access(true) }), "open");
    // The reader cookie never opens quizzes: the course lock ignores it.
    assert.equal(courseLock(paid, { email: null, access: null, reader }), "members");
    assert.equal(canPlayClips(paid, { email: null, access: null }), false);
    assert.equal(canPlayClips(paid, { email: null, access: null, reader }), true);
  });

  it("normalizes the mobile numbers the exercise gate collects", () => {
    assert.equal(normalizePhone("(415) 295-5777"), "+14152955777");
    assert.equal(normalizePhone("1 415 295 5777"), "+14152955777");
    assert.equal(normalizePhone("+44 20 7946 0958"), "+442079460958");
    assert.equal(normalizePhone("12345"), null);
    assert.equal(normalizePhone(""), null);
    assert.equal(formatPhone("+14152955777"), "(415) 295-5777");
  });

  it("treats grants without an end date as live and past ones as ended", () => {
    assert.equal(grantIsLive({ source: "manual", grantedAt: "", expiresAt: null }), true);
    assert.equal(grantIsLive({ source: "coaching", grantedAt: "", expiresAt: "2000-01-01T00:00:00Z" }), false);
    const account = readAccount("a@b.co", { grants: [{ source: "manual", grantedAt: "x", expiresAt: "" }, { bad: 1 }] });
    assert.equal(account.grants.length, 1);
    assert.equal(account.grants[0]!.expiresAt, null);
  });

  it("only redirects to same-site, non-admin paths after sign-in", () => {
    assert.equal(safeNextPath("/university/one-person-company"), "/university/one-person-company");
    assert.equal(safeNextPath("//evil.example"), "/account");
    assert.equal(safeNextPath("https://evil.example"), "/account");
    assert.equal(safeNextPath("/admin/coaching"), "/account");
    assert.equal(safeNextPath(undefined), "/account");
  });
});

describe("sign-in redirects", () => {
  // Behind Cloud Run, request.url is the container address (0.0.0.0:8080),
  // so redirects must be built from the public site origin.
  it("builds verify and logout redirects from the site origin", () => {
    for (const rel of ["app/api/account/verify/route.ts", "app/api/account/logout/route.ts"]) {
      const src = fs.readFileSync(path.join(__dirname, "..", rel), "utf8");
      assert.doesNotMatch(src, /request\.url/, rel);
      assert.match(src, /getSiteOrigin\(\)/, rel);
    }
  });
});

describe("facts checked date", () => {
  it("reads checked: YYYY-MM from a lesson's front matter, and only there", async () => {
    const { factsChecked } = await import("../lib/learn/blocks");
    assert.equal(factsChecked("---\nmodule: 1\nchecked: 2026-12\n---\n# Lesson"), "December 2026");
    assert.equal(factsChecked("---\nmodule: 1\n---\n# Lesson\nchecked: 2026-12"), null);
    assert.equal(factsChecked("---\nchecked: 2026-13\n---\n"), null);
  });

  it("every checked: line in a lesson is a real month", () => {
    const root = path.join(process.cwd(), "content/learn/courses");
    for (const course of fs.readdirSync(root)) {
      const dir = path.join(root, course, "lessons");
      if (!fs.existsSync(dir)) continue;
      for (const file of fs.readdirSync(dir)) {
        const raw = fs.readFileSync(path.join(dir, file), "utf8");
        const line = raw.match(/^checked:.*$/m);
        if (line) assert.match(line[0], /^checked: 20\d\d-(0[1-9]|1[0-2])$/, `${course}/${file}`);
      }
    }
  });
});
