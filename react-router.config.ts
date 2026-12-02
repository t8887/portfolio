import type { Config } from "@react-router/dev/config";
import frontMatter from "front-matter";
import { existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { projects } from "./app/content/projects";
import { includeDrafts, isVisible } from "./app/lib/drafts";

const NOTES_DIR = "app/content/notes";

/** Every note is app/content/notes/<slug>.md; the file name is its slug. */
const notes = readdirSync(NOTES_DIR)
  .filter((file) => file.endsWith(".md"))
  .map((file) => ({
    slug: file.replace(/\.md$/, ""),
    meta: frontMatter<{ draft?: boolean }>(readFileSync(join(NOTES_DIR, file), "utf8")).attributes,
  }));

export default {
  // Static site: no server at runtime. Every page below is rendered to HTML at build time.
  ssr: false,
  // With ssr: false, React Router serves loader data only for these paths, on the dev server too,
  // so drafts must be on the list in dev or their pages 404.
  async prerender({ getStaticPaths }) {
    const drafts = includeDrafts();
    return [
      ...getStaticPaths(), // "/", "/projects", "/notes"
      ...projects.map((project) => `/projects/${project.slug}`),
      ...notes.filter((note) => isVisible(note.meta, drafts)).map((note) => `/notes/${note.slug}`),
    ];
  },
  // Draft diagrams live in public/notes/<slug>/ and Vite copies public/ as is. Remove them from the
  // build so an unpublished note leaves nothing behind (scripts/check-drafts.mjs verifies it).
  buildEnd({ reactRouterConfig }) {
    for (const note of notes.filter((item) => item.meta.draft === true)) {
      const dir = join(reactRouterConfig.buildDirectory, "client", "notes", note.slug);
      if (existsSync(dir)) rmSync(dir, { recursive: true, force: true });
    }
  },
} satisfies Config;
