import type { Project } from "./types";

/** Order here = order on the site. Body text lives in ./projects/<slug>.md */
export const projects = [
  {
    slug: "utec",
    kind: "client",
    title: "Construction SaaS at 6M users",
    clientDisplay: "TODO(onkar): real name allowed? else keep anonymized",
    period: "TODO(onkar)",
    role: "Backend engineer",
    summary: "VAPT-hardened platform on AWS with nested CloudFormation and OpenSearch-powered search.",
    stack: ["Node.js", "AWS Lambda", "CloudFormation", "OpenSearch", "MySQL", "MongoDB"],
    metrics: [{ value: "6M", label: "users" }],
    featured: true,
    tone: "olive",
  },
  {
    slug: "portfolio",
    kind: "personal",
    title: "This site",
    period: "2026",
    role: "Design & build",
    summary: "Static React Router site with a token-based SCSS theme system.",
    stack: ["React", "React Router", "TypeScript", "SCSS"],
    metrics: [],
    links: { github: "https://github.com/t8887" },
    status: "live",
    featured: true,
    tone: "lime",
  },
] satisfies Project[];
