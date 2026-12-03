import { site } from "./site";
import type { HeroDeckContent } from "./types";

/** The hero's stack of cards. Card 1 repeats facts stated elsewhere on the site; cards 2–5 are resume results. */
export const heroDeck: HeroDeckContent = {
  label: "Highlights",
  cards: [
    {
      kind: "facts",
      id: "glance",
      title: "At a glance",
      status: site.status.label,
      stats: [
        { value: "5+", label: "Years" },
        { value: "6M+", label: "Users served" },
        { value: "8", label: "Engineers led" },
      ],
      rows: [
        { label: "Focus", tags: ["Node.js", "TypeScript", "AWS serverless"] },
        { label: "Data", tags: ["MySQL", "MongoDB", "OpenSearch", "Redis"] },
      ],
      location: site.location,
      availability: "Immediate joiner",
      resume: { href: site.links.resume, label: site.labels.resume, ariaLabel: site.labels.resumeAria },
    },
    {
      kind: "stat",
      id: "faster-app",
      metric: "35%",
      metricLabel: "faster application performance",
      title: "Faster app for 6M+ users",
      points: [
        "Moved heavy search off MySQL and MongoDB onto OpenSearch",
        "Added Redis caching for frequently read data",
        "Pushed filtering into the database instead of application code",
      ],
      where: "UTEC by UltraTech · iProgrammer",
      stack: ["OpenSearch", "Redis", "MySQL", "Node.js"],
      projectSlug: "utec",
    },
    {
      kind: "stat",
      id: "aws-bill",
      metric: "25%",
      metricLabel: "lower AWS bill",
      title: "Lower AWS bill",
      points: [
        "Trimmed Lambda packages so functions start faster and run for less time",
        "Took search load off the primary databases with OpenSearch",
        "Kept infrastructure lean and traceable with nested CloudFormation",
      ],
      where: "UTEC by UltraTech · iProgrammer",
      stack: ["AWS Lambda", "OpenSearch", "CloudFormation"],
      projectSlug: "utec",
    },
    {
      kind: "stat",
      id: "data-processing",
      metric: "25%",
      metricLabel: "faster data processing",
      title: "Faster catalog processing",
      points: [
        "Redesigned the Azure Functions pipeline moving Olay's catalog from BigCommerce to Shopify",
        "Batched requests and ran them with controlled parallelism",
        "Cursor-based pagination and a data-mapping layer, with 100% data consistency at cutover",
      ],
      where: "P&G (Olay) · LTIMindtree",
      stack: ["Azure Functions", "Node.js", "Shopify GraphQL"],
      projectSlug: "olay-migration",
    },
    {
      kind: "stat",
      id: "team",
      metric: "20%",
      metricLabel: "team skill and productivity",
      title: "Stronger engineering team",
      points: [
        "Led 8 senior engineers within a 110-member programme",
        "Structured mentoring over 6 months, plus regular code reviews",
        "Got new joiners to production in their first sprint",
      ],
      where: "UTEC by UltraTech · iProgrammer",
      stack: ["Mentoring", "Code review", "Onboarding"],
      projectSlug: "utec",
    },
  ],
  labels: {
    previous: "Previous card",
    next: "Next card",
    pause: "Pause auto-advance",
    play: "Start auto-advance",
    card: "Card",
    of: "of",
    goTo: "Go to card",
    caseStudy: "Read the case study",
  },
};
