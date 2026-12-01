import type { SkillGroup } from "./types";

/**
 * Skills by group. `usedIn` lists project slugs, and only where the plan says the tool was used.
 * TODO(onkar): add the rest of your stack and the projects each skill appeared in.
 */
export const skills: SkillGroup[] = [
  {
    name: "Languages",
    skills: [{ name: "TypeScript", usedIn: ["portfolio"] }],
  },
  {
    name: "Backend & APIs",
    skills: [
      { name: "Node.js", usedIn: ["utec", "vkonnect"] },
      { name: "Express", usedIn: ["vkonnect"] },
      { name: "GraphQL", usedIn: ["olay-migration"] },
    ],
  },
  {
    name: "AWS & Cloud",
    skills: [
      { name: "Lambda", usedIn: ["utec", "vkonnect"] },
      { name: "CloudFormation", usedIn: ["utec"] },
      { name: "EC2", usedIn: ["vkonnect"] },
      { name: "Amplify", usedIn: ["cicd"] },
      { name: "CodeCommit", usedIn: ["cicd"] },
    ],
  },
  {
    name: "Databases & Search",
    skills: [
      { name: "OpenSearch", usedIn: ["utec", "search-sync"] },
      { name: "MySQL", usedIn: ["utec", "search-sync"] },
      { name: "MongoDB", usedIn: ["utec", "search-sync", "vkonnect"] },
    ],
  },
  {
    name: "AI & Agents",
    skills: [
      { name: "GPT-4 / GPT-5.1", usedIn: ["risk-ai"] },
      { name: "Agentic workflows", usedIn: ["risk-ai"] },
    ],
  },
  {
    name: "DevOps & Testing",
    skills: [
      { name: "CI/CD pipelines", usedIn: ["cicd"] },
      { name: "Postman", usedIn: ["cicd"] },
    ],
  },
];
