import type { Education, Role } from "./types";

/** Work history, newest first. Source: the résumé. */
export const roles: Role[] = [
  {
    company: "LTIMindtree",
    companyUrl: "https://www.ltimindtree.com/",
    title: "Senior Software Engineer",
    start: "2025-05",
    end: "2026-03",
    location: "Pune",
    summary:
      "AI and commerce platforms for two global brands. For EY, re-architected the Risk.ai audit agents and moved them to GPT-5.1 with zero regressions. For P&G, built the Azure pipeline that moved Olay's catalog to Shopify with 100% data consistency.",
    projects: ["risk-ai", "olay-migration"],
    tone: "olive",
  },
  {
    company: "Synechron",
    companyUrl: "https://www.synechron.com/",
    title: "Associate Technology",
    start: "2024-12",
    end: "2025-03",
    location: "Pune",
    summary:
      "Joined Asurion Japan's device-protection and insurance platform, ramped up fast on a large enterprise codebase and shipped React and Node.js features across forms, reusable components and API-driven flows.",
    projects: ["asurion"],
    tone: "charcoal",
  },
  {
    company: "iProgrammer Solutions",
    companyUrl: "https://www.iprogrammer.com/",
    title: "Senior Software Developer",
    start: "2021-12",
    end: "2024-09",
    location: "Pune",
    summary:
      "Led 8 senior engineers on UTEC by UltraTech, a construction SaaS for 6M+ users. Moved search onto OpenSearch, cut deployment time by 40% with nested CloudFormation, and hardened the API against VAPT findings.",
    projects: ["utec"],
    tone: "olive",
  },
  {
    company: "Reapmind Innovations",
    companyUrl: "https://reapmind.com/",
    title: "MERN Stack Developer",
    start: "2021-02",
    end: "2021-11",
    location: "Pune",
    summary:
      "Built Vkonnect Health's admin panel and patient web app, then moved its Node.js backend from EC2 to AWS Lambda with zero-downtime CI/CD.",
    projects: ["vkonnect"],
    tone: "charcoal",
  },
];

export const education: Education = {
  degree: "BCA",
  degreeFull: "Bachelor of Computer Applications (BCA)",
  cgpa: "8.40 / 10",
  institution: "Bharati Vidyapeeth (Deemed to be University)",
  institutionUrl: "https://bvuniversity.edu.in/",
  location: "Pune",
  period: "2018 – 2021",
};
