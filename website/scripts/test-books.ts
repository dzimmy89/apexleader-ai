import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import sitemap from "../app/sitemap";
import { BOOKS, getBook } from "../content/books";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

describe("book resource pages", () => {
  // These two addresses are printed in books on sale. They must keep working.
  it("keeps the printed addresses", () => {
    assert.ok(getBook("claude"));
    assert.ok(getBook("bookkeeping"));
  });

  it("has the worksheets, prompts and secure links each book promises", () => {
    for (const book of BOOKS) {
      assert.ok(existsSync(join(ROOT, "public", book.worksheets.file)), book.worksheets.file);
      const prompts = book.chapters.flatMap((c) => c.prompts);
      assert.ok(prompts.length > 0, book.slug);
      for (const p of prompts) assert.ok(p.text.trim() && p.title.trim(), `${book.slug}: ${p.title}`);
      for (const l of book.links.flatMap((g) => g.items)) assert.match(l.url, /^https:\/\//);
    }
  });

  it("lists each book in the sitemap", () => {
    const urls = sitemap().map((e) => e.url);
    for (const book of BOOKS) assert.ok(urls.some((u) => u.endsWith(`/books/${book.slug}`)), book.slug);
  });
});
