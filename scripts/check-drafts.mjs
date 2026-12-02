// Runs after `npm run build`. Fails if any draft note left a trace in the static output:
// a page, a data file or an asset folder under build/client/notes, or an entry in sitemap.xml.
import frontMatter from "front-matter";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const NOTES_DIR = "app/content/notes";
const CLIENT = "build/client";

const drafts = readdirSync(NOTES_DIR)
  .filter((file) => file.endsWith(".md"))
  .filter((file) => frontMatter(readFileSync(join(NOTES_DIR, file), "utf8")).attributes.draft === true)
  .map((file) => file.replace(/\.md$/, ""));

if (!existsSync(CLIENT)) {
  process.stderr.write(`${CLIENT} not found. Run npm run build first.\n`);
  process.exit(1);
}

const sitemapPath = join(CLIENT, "sitemap.xml");
const sitemap = existsSync(sitemapPath) ? readFileSync(sitemapPath, "utf8") : "";
const built = existsSync(join(CLIENT, "notes")) ? readdirSync(join(CLIENT, "notes")) : [];

const problems = drafts.flatMap((slug) => [
  ...built
    .filter((name) => name === slug || name.startsWith(`${slug}.`))
    .map((name) => `build/client/notes/${name}`),
  ...(sitemap.includes(`/notes/${slug}`) ? [`sitemap.xml lists /notes/${slug}`] : []),
]);

if (problems.length > 0) {
  process.stderr.write(`Draft notes leaked into the build:\n${problems.map((p) => `  - ${p}`).join("\n")}\n`);
  process.exit(1);
}
process.stdout.write(`drafts ok (${drafts.length} drafts, none in the build)\n`);
