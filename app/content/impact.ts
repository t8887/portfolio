import type { ImpactItem, ImpactSection } from "./types";

export const impactSection: ImpactSection = {
  number: "01",
  title: "What your team gets",
  subtitle: "Pick the problem on your roadmap. Each one links to work I've already shipped.",
  caseStudyLabel: "See the case study",
  switchHint: "↑ ↓ to switch",
  closing:
    "Looking for full-time senior backend roles: B2B fintech infrastructure, AI-application products, search-heavy platforms, serverless-native teams.",
  resumeLabel: "Download résumé",
};

/**
 * "What your team gets": problem → proof. `projectSlug` must exist in projects.ts
 * (content.test.ts checks). Descriptions only state what the project plan records.
 */
export const impact: ImpactItem[] = [
  {
    id: "search",
    title: "Search that keeps up at scale",
    eyebrow: "Construction SaaS · Search",
    metric: "TODO(onkar)", // e.g. query latency or records indexed
    metricLabel: "TODO(onkar)",
    description:
      "OpenSearch kept in sync with MySQL and MongoDB by a change-watching Lambda, plus scripts to migrate and re-index.",
    projectSlug: "utec",
  },
  {
    id: "ai-agents",
    title: "AI agents in production",
    eyebrow: "Agentic AI platform",
    metric: "TODO(onkar)",
    metricLabel: "TODO(onkar)",
    description: "An agentic platform re-architected from GPT-4 to GPT-5.1.",
    projectSlug: "risk-ai",
  },
  {
    id: "migrations",
    title: "Migrations without downtime",
    eyebrow: "Commerce · Healthcare",
    metric: "TODO(onkar)",
    metricLabel: "TODO(onkar)",
    description: "BigCommerce moved to Shopify GraphQL, and a telemedicine backend moved from EC2 to Lambda.",
    projectSlug: "olay-migration",
  },
  {
    id: "security",
    title: "Secure, audited infrastructure",
    eyebrow: "Construction SaaS · Security",
    metric: "6M",
    metricLabel: "users on a VAPT-hardened platform",
    description: "Infrastructure defined as nested CloudFormation stacks and hardened after a VAPT.",
    projectSlug: "utec",
  },
  {
    id: "delivery",
    title: "Shipping safely, every time",
    eyebrow: "CI/CD",
    metric: "TODO(onkar)",
    metricLabel: "TODO(onkar)",
    description:
      "Automated pipelines at Reapmind (CodeCommit, Amplify) and iProgrammer (Postman post-deploy reports).",
    projectSlug: "cicd",
  },
];
