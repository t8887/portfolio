import type { SkillGroup } from "./types";

/**
 * Skills by group, from the résumé. `usedIn` lists project slugs, and only where a project's
 * own stack or write-up supports it; an empty list means the skill has no project link.
 */
export const skills: SkillGroup[] = [
  {
    name: "Languages",
    skills: [
      { name: "JavaScript (ES6+)", usedIn: [] },
      { name: "TypeScript", usedIn: ["risk-ai", "asurion", "portfolio"] },
      { name: "SQL", usedIn: [] },
      { name: "HTML5", usedIn: [] },
      { name: "CSS3", usedIn: [] },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", usedIn: ["utec", "risk-ai", "olay-migration", "asurion", "vkonnect"] },
      { name: "Express.js", usedIn: ["vkonnect"] },
      { name: "REST APIs", usedIn: ["olay-migration", "asurion"] },
      { name: "Microservices", usedIn: [] },
      { name: "Event-Driven Architecture", usedIn: ["utec"] },
      { name: "Serverless Framework", usedIn: ["vkonnect"] },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "React.js", usedIn: ["risk-ai", "asurion", "vkonnect", "portfolio"] },
      { name: "React Hooks", usedIn: ["vkonnect"] },
    ],
  },
  {
    name: "AWS",
    skills: [
      { name: "Lambda", usedIn: ["utec", "vkonnect"] },
      { name: "API Gateway", usedIn: [] },
      { name: "EC2", usedIn: ["vkonnect"] },
      { name: "S3", usedIn: [] },
      { name: "CloudFormation (nested stacks)", usedIn: ["utec"] },
      { name: "Amplify", usedIn: ["vkonnect"] },
      { name: "CloudWatch", usedIn: [] },
      { name: "IAM", usedIn: [] },
      { name: "KMS", usedIn: [] },
      { name: "VPC", usedIn: [] },
      { name: "Route 53", usedIn: [] },
      { name: "SNS", usedIn: ["utec"] },
      { name: "SQS", usedIn: ["utec"] },
      { name: "SES", usedIn: [] },
      { name: "Athena", usedIn: [] },
      { name: "RDS", usedIn: [] },
      { name: "Systems Manager", usedIn: [] },
      { name: "Cost Explorer", usedIn: [] },
    ],
  },
  {
    name: "Generative AI",
    skills: [
      { name: "LLM integration (GPT-4 / GPT-5.1)", usedIn: ["risk-ai"] },
      { name: "Prompt architecture & system prompts", usedIn: ["risk-ai"] },
      { name: "Model Context Protocol (MCP)", usedIn: [] },
      { name: "Prompt evaluation & regression testing", usedIn: ["risk-ai"] },
    ],
  },
  {
    name: "Databases & Search",
    skills: [
      { name: "MySQL", usedIn: ["utec"] },
      { name: "MongoDB", usedIn: ["utec", "vkonnect"] },
      { name: "Redis", usedIn: ["utec"] },
      { name: "OpenSearch / Elasticsearch", usedIn: ["utec"] },
      { name: "Query optimisation", usedIn: ["utec"] },
      { name: "Large-scale data migration", usedIn: ["olay-migration"] },
    ],
  },
  {
    name: "DevOps & Quality",
    skills: [
      { name: "CI/CD (GitLab CI, Serverless Framework, AWS SAM)", usedIn: ["utec", "vkonnect"] },
      { name: "Infrastructure as Code", usedIn: ["utec"] },
      { name: "Zero-downtime deployment", usedIn: ["vkonnect"] },
      { name: "Postman API test suites", usedIn: ["utec"] },
      { name: "Git", usedIn: [] },
    ],
  },
  {
    name: "Security",
    skills: [
      { name: "VAPT remediation", usedIn: ["utec"] },
      { name: "Joi schema validation", usedIn: ["utec"] },
      { name: "SQL & XSS injection prevention", usedIn: [] },
      { name: "IAM policy design", usedIn: [] },
    ],
  },
  {
    name: "Ways of Working",
    skills: [
      { name: "Agile", usedIn: [] },
      { name: "Requirement gathering", usedIn: ["utec"] },
      { name: "Code review", usedIn: ["utec"] },
      { name: "Mentoring", usedIn: [] },
      { name: "Clean code", usedIn: [] },
      { name: "SOLID", usedIn: [] },
    ],
  },
];
