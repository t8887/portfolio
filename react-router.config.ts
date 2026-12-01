import type { Config } from "@react-router/dev/config";
import { readdirSync, readFileSync } from "node:fs";
import { projects } from "./app/content/projects";

/** Every published note is a markdown file in app/content/notes; its file name is its slug. Drafts are skipped. */
const noteSlugs = readdirSync("app/content/notes")
  .filter((file) => file.endsWith(".md"))
  .filter((file) => !/^draft:\s*true\s*$/m.test(readFileSync(`app/content/notes/${file}`, "utf8")))
  .map((file) => file.replace(/\.md$/, ""));

export default {
  // Static site: no server at runtime. Every page below is rendered to HTML at build time.
  ssr: false,
  async prerender({ getStaticPaths }) {
    return [
      ...getStaticPaths(), // "/", "/projects", "/notes"
      ...projects.map((project) => `/projects/${project.slug}`),
      ...noteSlugs.map((slug) => `/notes/${slug}`),
    ];
  },
} satisfies Config;
