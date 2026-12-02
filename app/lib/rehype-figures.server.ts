import type { Element, Root } from "hast";

/**
 * Rehype plugin: a paragraph holding only an image becomes <figure>, and the image's markdown title
 * (`![alt](src "caption")`) becomes the <figcaption>. Written by hand to avoid a dependency.
 */
export function rehypeFigures() {
  const visit = (node: Root | Element) => {
    node.children.forEach((child, index) => {
      if (child.type !== "element") return;

      const image = child.tagName === "p" && child.children.length === 1 ? child.children[0] : null;
      if (image?.type !== "element" || image.tagName !== "img") {
        visit(child);
        return;
      }

      const { title, ...properties } = image.properties;
      const figure: Element = {
        type: "element",
        tagName: "figure",
        properties: {},
        children: [{ ...image, properties: { ...properties, loading: "lazy" } }],
      };
      if (typeof title === "string") {
        figure.children.push({
          type: "element",
          tagName: "figcaption",
          properties: {},
          children: [{ type: "text", value: title }],
        });
      }
      node.children[index] = figure;
    });
  };

  return (tree: Root) => visit(tree);
}
