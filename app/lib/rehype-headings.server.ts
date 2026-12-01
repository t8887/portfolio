import type { Element, ElementContent, Root } from "hast";

export interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

const textOf = (node: ElementContent): string =>
  node.type === "text" ? node.value : node.type === "element" ? node.children.map(textOf).join("") : "";

/**
 * Rehype plugin (run after rehype-slug). For every h2/h3 it records the heading for the table of
 * contents in `file.data.headings` and appends a "#" anchor link. Written by hand to avoid a dependency.
 */
export function rehypeHeadings() {
  return (tree: Root, file: { data: Record<string, unknown> }) => {
    const headings: Heading[] = [];

    const visit = (node: Root | Element) => {
      for (const child of node.children) {
        if (child.type !== "element") continue;
        if ((child.tagName === "h2" || child.tagName === "h3") && typeof child.properties.id === "string") {
          const id = child.properties.id;
          headings.push({
            id,
            text: child.children.map(textOf).join(""),
            level: child.tagName === "h2" ? 2 : 3,
          });
          child.children.push({
            type: "element",
            tagName: "a",
            properties: { className: ["anchor"], href: `#${id}`, ariaLabel: "Link to this section" },
            children: [{ type: "text", value: "#" }],
          });
        }
        visit(child);
      }
    };

    visit(tree);
    file.data.headings = headings;
  };
}
