import assert from "node:assert/strict";
import { dayKey, linkKey, normalizeCampaign, normalizeSource, parseStep } from "../lib/sales-page/events";

assert.equal(parseStep("visit"), "visit");
assert.equal(parseStep("booked"), "booked");
assert.equal(parseStep("__proto__"), null);
assert.equal(parseStep(undefined), null);

assert.equal(normalizeSource("YouTube "), "youtube");
assert.equal(normalizeSource("twitter"), "x");
assert.equal(normalizeSource(""), "direct");
assert.equal(normalizeSource("a.b.c"), "other");
assert.equal(normalizeSource("someone@example.com"), "other");

assert.equal(linkKey("X", "Checklist "), "x|checklist");
assert.equal(linkKey("telegram", undefined), "telegram|none");
assert.equal(linkKey(null, "a.b"), "direct|other");
assert.equal(normalizeCampaign("someone@example.com"), "other");

assert.equal(dayKey(new Date("2026-12-22T06:30:00Z")), "2026-12-21");
assert.equal(dayKey(new Date("2026-12-22T07:30:00Z")), "2026-12-22");

console.log("sales page events: ok");
