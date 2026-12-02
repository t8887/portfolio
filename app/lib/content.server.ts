// Reads markdown content at build time. Only route loaders call these.
import frontMatter from "front-matter";
import type { NoteMeta } from "~/content/types";
import { isVisible } from "./drafts";
import { renderMarkdown, renderMarkdownWithHeadings } from "./markdown.server";
import { readingTime } from "./reading-time";

const noteFiles = import.meta.glob<string>("/app/content/notes/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const projectFiles = import.meta.glob<string>("/app/content/projects/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function slugFromPath(path: string): string {
  return path.slice(path.lastIndexOf("/") + 1).replace(/\.md$/, "");
}

/** YAML turns `date: 2026-12-01` into a Date object; keep it a plain ISO string. */
function toIsoDate(value: unknown): string {
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
}

export interface NoteSummary extends NoteMeta {
  slug: string;
  readingMinutes: number;
}

function parseNote(path: string, raw: string) {
  const { attributes, body } = frontMatter<NoteMeta>(raw);
  const summary: NoteSummary = {
    ...attributes,
    date: toIsoDate(attributes.date),
    slug: slugFromPath(path),
    readingMinutes: readingTime(body),
  };
  return { summary, body };
}

/** All visible notes, newest first. Drafts show only in `npm run dev` (see lib/drafts.ts). */
export function getNotes(): NoteSummary[] {
  return Object.entries(noteFiles)
    .map(([path, raw]) => parseNote(path, raw).summary)
    .filter((note) => isVisible(note))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getNote(slug: string) {
  const entry = Object.entries(noteFiles).find(([path]) => slugFromPath(path) === slug);
  if (!entry) return null;
  const { summary, body } = parseNote(...entry);
  if (!isVisible(summary)) return null;
  return { ...summary, ...(await renderMarkdownWithHeadings(body)) };
}

export async function getProjectBodyHtml(slug: string): Promise<string | null> {
  const entry = Object.entries(projectFiles).find(([path]) => slugFromPath(path) === slug);
  return entry ? renderMarkdown(entry[1]) : null;
}
