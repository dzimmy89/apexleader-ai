/**
 * Lesson figures (`:::figure`, lib/learn/figures.ts): every figure in every
 * course parses, passes its kind's checks, uses real Lucide icons, has a
 * unique id in its piece, and renders. Run: npx tsx scripts/test-learn-figures.ts
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import * as React from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { figureWords, parseFigure, niceTicks, type Figure } from "../lib/learn/figures";
import { lessonBody, splitBlocks } from "../lib/learn/blocks";
import { cheatSheetBody, cheatSheetFigureCount } from "../lib/learn/cheatsheet";
import { Figure as FigureView, lucide } from "../components/learn/figures/Figure";

(globalThis as { React?: typeof React }).React = React;

const COURSES = path.join(__dirname, "..", "content", "learn", "courses");

/** Every :::figure body in a piece, by scanning lines (so a broken figure is still found). */
function figureBodies(raw: string): string[] {
  const out: string[] = [];
  const lines = raw.split("\n");
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*(```|~~~)/.test(lines[i]!)) fence = !fence;
    if (fence || lines[i]!.trim() !== ":::figure") continue;
    const body: string[] = [];
    for (i++; i < lines.length && lines[i]!.trim() !== ":::"; i++) body.push(lines[i]!);
    out.push(body.join("\n"));
  }
  return out;
}

function pieces(): { file: string; raw: string }[] {
  const out: { file: string; raw: string }[] = [];
  for (const course of fs.readdirSync(COURSES)) {
    for (const kind of ["lessons", "exercises"]) {
      const dir = path.join(COURSES, course, kind);
      if (!fs.existsSync(dir)) continue;
      for (const f of fs.readdirSync(dir)) out.push({ file: `${course}/${kind}/${f}`, raw: fs.readFileSync(path.join(dir, f), "utf8") });
    }
  }
  return out;
}

function icons(f: Figure): string[] {
  const out: string[] = [];
  const walk = (v: unknown, key = "") => {
    if (key === "icon" && typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach((x) => walk(x));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, k);
  };
  walk(f);
  return out;
}

describe("lesson figures", () => {
  const all = pieces();

  it("parses and checks every figure in every course", () => {
    const problems: string[] = [];
    for (const { file, raw } of all) {
      const ids = new Set<string>();
      for (const body of figureBodies(raw)) {
        const r = parseFigure(body);
        if (!r.ok) {
          problems.push(`${file} ${r.id || "(no id)"}: ${r.errors.join("; ")}`);
          continue;
        }
        const f = r.figure;
        if (ids.has(f.id)) problems.push(`${file} ${f.id}: id used twice in this piece`);
        ids.add(f.id);
        for (const name of icons(f)) if (!lucide(name)) problems.push(`${file} ${f.id}: no Lucide icon called "${name}"`);
        const words = figureWords(f).split(/\s+/).filter(Boolean).length;
        if (words > 260) problems.push(`${file} ${f.id}: ${words} words; keep a figure under 260`);
        if (f.alt.split(/\s+/).length > 70) problems.push(`${file} ${f.id}: alt text over 70 words`);
      }
    }
    assert.deepEqual(problems, []);
  });

  it("renders every figure through the lesson body", () => {
    for (const { file, raw } of all) {
      const n = figureBodies(raw).length;
      if (!n) continue;
      const segs = splitBlocks(lessonBody(raw).body);
      const count = (s: ReturnType<typeof splitBlocks>): number =>
        s.reduce((a, x) => a + (x.type === "figure" ? 1 : x.type === "example" ? count(x.segments) : 0), 0);
      assert.equal(count(segs), n, `${file}: every :::figure should reach the page`);
    }
  });

  it("puts every lesson figure, the key concept and the takeaways on its cheat sheet", () => {
    for (const { file, raw } of all) {
      if (!file.includes("/lessons/")) continue;
      const body = lessonBody(raw).body;
      const n = cheatSheetFigureCount(body);
      if (!n) continue;
      const segs = splitBlocks(cheatSheetBody(body));
      assert.equal(segs.filter((x) => x.type === "figure").length, n, `${file}: cheat sheet figures`);
      assert.ok(segs.some((x) => x.type === "callout" && x.kind === "takeaways"), `${file}: cheat sheet takeaways`);
      assert.ok(segs.every((x) => x.type !== "markdown" || !x.text.trim()), `${file}: cheat sheet carries only blocks`);
    }
  });

  it("rejects a figure without alt text or with the wrong shape", () => {
    assert.equal(parseFigure("id: a\nkind: flow\ntitle: T\nsteps:\n  - title: one\n  - title: two").ok, false);
    assert.equal(parseFigure("id: a\nkind: nope\ntitle: T\nalt: x").ok, false);
    assert.equal(parseFigure("id: a\nkind: chart\ntitle: T\nalt: x\nchart:\n  x: [a, b]\n  series:\n    - name: s\n      values: [1]").ok, false);
    assert.equal(parseFigure("id: a\nkind: annotated\ntitle: T\nalt: x\ncode: |\n  line [1]\nnotes:\n  - title: n1\n  - title: n2").ok, false);
    assert.equal(parseFigure("::: not yaml : : :").ok, false);
  });

  it("draws each kind with its words as page text", () => {
    const samples = [
      "id: f1\nkind: flow\ntitle: Agents draft, you approve\nalt: x\nsteps:\n  - title: Research agent finds 30 owners\n  - title: You approve\n    who: you",
      "id: f2\nkind: chart\ntitle: Cash\nalt: Cash by week\nchart:\n  x: [W1, W2, W3]\n  prefix: $\n  suffix: k\n  series:\n    - name: Plan\n      values: [19, 26.8, 20.1]\n  threshold: {value: 15, label: Buffer}\n  marks:\n    - {x: 2, label: Tax week}",
      "id: f3\nkind: table\ntitle: Plans\nalt: x\ncolumns: [Plan, Price, Codex]\nrows:\n  - [ChatGPT Plus, $20, yes]\n  - [Claude Pro, $20, no]\nhighlight: 0",
      "id: f4\nkind: annotated\ntitle: CLAUDE.md\nalt: x\ncode: |\n  ## Rules [1]\n  - Never invent prices\nnotes:\n  - title: Lines it must not cross",
    ];
    for (const s of samples) {
      const r = parseFigure(s);
      assert.ok(r.ok, `sample should parse: ${!r.ok ? r.errors.join("; ") : ""}`);
      const html = renderToStaticMarkup(createElement(FigureView, { figure: r.figure }));
      assert.match(html, new RegExp(r.figure.title));
      assert.match(html, /<figure/);
    }
    const chart = renderToStaticMarkup(createElement(FigureView, { figure: (parseFigure(samples[1]!) as { figure: Figure }).figure }));
    assert.match(chart, /Show the numbers/);
    assert.match(chart, /\$26\.8k/);
    assert.match(chart, /Cash by week/, "a chart carries its alt text for screen readers");
  });

  it("makes round chart ticks", () => {
    assert.deepEqual(niceTicks(10, 30, 4), [10, 15, 20, 25, 30]);
    assert.deepEqual(niceTicks(0, 7, 3), [0, 2.5, 5, 7.5]);
  });
});
