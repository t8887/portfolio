import type { Config } from "@react-router/dev/config";
import { readdirSync } from "node:fs";
import { projects } from "./app/content/projects";

/** Every note is a markdown file in app/content/notes; its file name is its slug. */
const noteSlugs = readdirSync("app/content/notes")
  .filter((file) => file.endsWith(".md"))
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
