/**
 * The shape of every piece of content on the site.
 * Content files (site.ts, projects.ts, …) must satisfy these types, so a typo
 * or missing field fails `npm run typecheck` instead of breaking a page.
 */

export type Tone = "olive" | "charcoal" | "lime";
export type Status = "live" | "in-progress" | "next";

export interface Link {
  label: string;
  href: string;
}

export interface Site {
  name: string;
  shortName: string;
  roleLine: string;
  location: string;
  availability: string;
  email: string;
  links: { linkedin: string; github: string; resume: string; booking?: string };
  hero: { headline: string; credibility: string; story: string };
  nav: Link[];
  footer: {
    /** Own tagline. Leave undefined until written: the footer hides it. */
    tagline?: string;
    columns: { title: string; links: Link[] }[];
  };
  labels: { skipToContent: string; home: string; backToTop: string; lastUpdated: string };
  seo: { title: string; description: string; url: string; ogImage: string };
}

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  kind: "client" | "personal";
  title: string;
  /** Real client name. Only set when you are allowed to show it publicly. */
  client?: string;
  /** Anonymized label shown when `client` is not set. */
  clientDisplay?: string;
  period: string;
  role: string;
  summary: string;
  stack: string[];
  metrics: Metric[];
  links?: { github?: string; live?: string };
  status?: Status;
  featured?: boolean;
  tone: Tone;
  // Long-form body: app/content/projects/<slug>.md
}

/** Front matter at the top of every app/content/notes/<slug>.md file. */
export interface NoteMeta {
  title: string;
  date: string; // ISO, e.g. "2026-12-01"
  tags: string[];
  summary: string;
  draft?: boolean;
}
