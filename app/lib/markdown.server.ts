// ".server" in the file name guarantees this never reaches the browser bundle.
// Markdown is turned into HTML at build time, so readers download no parser.
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm) // tables, task lists, autolinks
  .use(remarkRehype)
  .use(rehypeSlug) // id="…" on headings, for anchor links
  .use(rehypeHighlight) // code block colours
  .use(rehypeStringify);

export async function renderMarkdown(markdown: string): Promise<string> {
  const file = await processor.process(markdown);
  return String(file);
}
