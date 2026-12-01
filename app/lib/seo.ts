import { site } from "~/content/site";

interface PageMeta {
  /** Page title without the site name. Omit on the home page. */
  title?: string;
  description?: string;
}

/** One place that builds <title>, description and social-card tags for every route. */
export function buildMeta({ title, description = site.seo.description }: PageMeta = {}) {
  const fullTitle = title ? `${title} · ${site.name}` : site.seo.title;

  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:image", content: site.seo.ogImage },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
