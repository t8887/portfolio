// ".server" in the file name guarantees this never reaches the browser bundle.
// Markdown is turned into HTML at build time, so readers download no parser.
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { rehypeFigures } from "./rehype-figures.server";
import { rehypeHeadings, type Heading } from "./rehype-headings.server";

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm) // tables, task lists, autolinks
  .use(remarkRehype)
  .use(rehypeFigures) // image + title → figure + caption
  .use(rehypeSlug) // id="…" on headings, for anchor links
  .use(rehypeHeadings) // "#" anchors + table-of-contents data
  .use(rehypeHighlight) // code block colours
  .use(rehypeStringify);

export interface RenderedMarkdown {
  html: string;
  /** h2/h3 headings in document order. */
  headings: Heading[];
}

export async function renderMarkdownWithHeadings(markdown: string): Promise<RenderedMarkdown> {
  const file = await processor.process(markdown);
  return { html: String(file), headings: (file.data.headings as Heading[] | undefined) ?? [] };
}

export async function renderMarkdown(markdown: string): Promise<string> {
  return (await renderMarkdownWithHeadings(markdown)).html;
}
