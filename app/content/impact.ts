import type { ImpactItem, ImpactSection } from "./types";

export const impactSection: ImpactSection = {
  number: "01",
  title: "What your team gets",
  subtitle: "Pick the problem on your roadmap. Each one links to work I've already shipped.",
  caseStudyLabel: "See the case study",
  switchHint: "↑ ↓ to switch",
  closing:
    "Looking for full-time senior backend roles: B2B fintech infrastructure, AI-application products, search-heavy platforms, serverless-native teams.",
};

/**
 * "What your team gets": problem → proof. `projectSlug` must exist in projects.ts
 * (content.test.ts checks). Every claim comes from the résumé.
 */
export const impact: ImpactItem[] = [
  {
    id: "search",
    title: "Search that keeps up at scale",
    eyebrow: "UTEC by UltraTech",
    metric: "6M+",
    metricLabel: "users on the platform",
    description:
      "UTEC: moved search from MySQL and MongoDB to OpenSearch, added Redis caching and pushed filtering into the database, so queries got faster and the primary databases stopped carrying read load.",
    projectSlug: "utec",
  },
  {
    id: "ai-agents",
    title: "AI agents that don't break in production",
    eyebrow: "EY Risk.ai",
    metric: "0",
    metricLabel: "regressions after a model migration",
    description:
      "EY Risk.ai: rebuilt the prompt infrastructure and moved the audit agents from GPT-4 to GPT-5.1, protected by structured output contracts and repeatable tests on real audit cases.",
    projectSlug: "risk-ai",
  },
  {
    id: "migrations",
    title: "Migrations without losing a record",
    eyebrow: "P&G (Olay)",
    metric: "100%",
    metricLabel: "data consistency at cutover",
    description:
      "P&G (Olay): Azure Functions pipeline from BigCommerce to Shopify with batching, controlled parallelism and a data-mapping layer, verified by post-migration reconciliation.",
    projectSlug: "olay-migration",
  },
  {
    id: "releases",
    title: "Releases that are fast and safe",
    eyebrow: "UTEC by UltraTech",
    metric: "40%",
    metricLabel: "faster deployments",
    description:
      "UTEC: nested CloudFormation, a leaner CI/CD pipeline, smaller Lambda packages and Postman contract tests that catch regressions before release.",
    projectSlug: "utec",
  },
  {
    id: "leadership",
    title: "Someone who leads, not just codes",
    eyebrow: "UTEC by UltraTech",
    metric: "8",
    metricLabel: "senior engineers led",
    description:
      "UTEC: technical direction inside a 110-member programme, scoped work directly with UltraTech stakeholders, ran code reviews and got new joiners to production in their first sprint.",
    projectSlug: "utec",
  },
];
