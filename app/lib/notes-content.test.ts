import { readdirSync, readFileSync } from "node:fs";
import frontMatter from "front-matter";
import { describe, expect, it } from "vitest";
import type { NoteMeta } from "~/content/types";
import { renderMarkdown } from "./markdown.server";

const dir = "app/content/notes";
const notes = readdirSync(dir)
  .filter((file) => file.endsWith(".md"))
  .map((file) => ({ file, ...frontMatter<NoteMeta>(readFileSync(`${dir}/${file}`, "utf8")) }));

describe("notes", () => {
  it.each(notes)("$file renders with no visible TODO or REVIEW marker", async ({ body }) => {
    const html = await renderMarkdown(body);
    expect(html).not.toMatch(/TODO\(onkar\)|REVIEW\(onkar\)/);
  });

  it.each(notes)("$file has a series and a summary", ({ attributes }) => {
    expect(attributes.series).toBeTruthy();
    expect(attributes.summary).toBeTruthy();
  });

  it.each(notes)("$file gives every image alt text and a caption", async ({ body }) => {
    const html = await renderMarkdown(body);
    for (const figure of html.match(/<figure>[\s\S]*?<\/figure>/g) ?? []) {
      expect(figure).toMatch(/alt="[^"]{10,}"/);
      expect(figure).toMatch(/<figcaption>.+<\/figcaption>/);
    }
    expect(html).not.toMatch(/<p><img/);
  });
});
