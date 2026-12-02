import type { Certification, LearningItem, LearningSection } from "./types";

export const learningSection: LearningSection = {
  number: "05",
  title: "Always learning",
  subtitle: "Where I studied, what I've completed, and what I'm working through now.",
  educationLabel: "Education",
  cgpaLabel: "CGPA",
  inProgressLabel: "In progress",
  completedLabel: "Completed",
  verifyLabel: "Verify",
};

export const inProgress: LearningItem[] = [
  {
    text: "AWS Certified Solutions Architect – Associate",
    note: "Target date: TODO(onkar)",
    status: "in-progress",
  },
  { text: "Data structures & algorithms", status: "in-progress" },
  { text: "Backend protocols & databases (Hussein Nasser)", status: "in-progress" },
  { text: "Design patterns in TypeScript", status: "in-progress" },
];

/** Completed certificates. Grouped by issuer on the page, in the order they first appear here. */
export const certifications: Certification[] = [
  {
    issuer: "HackerRank",
    name: "Node.js",
    href: "https://www.hackerrank.com/certificates/67a681f8958e",
  },
  {
    issuer: "HackerRank",
    name: "JavaScript",
    href: "https://www.hackerrank.com/certificates/71ca9f25cb1c",
  },
  {
    issuer: "HackerRank",
    name: "React.js",
    href: "https://www.hackerrank.com/certificates/7635ea874576",
  },
  {
    issuer: "HackerRank",
    name: "MySQL",
    href: "https://www.hackerrank.com/certificates/07b8656f1375",
  },
  {
    issuer: "HackerRank",
    name: "MySQL (Advanced)",
    href: "https://www.hackerrank.com/certificates/acc632deb8e6",
  },
  {
    issuer: "Udemy",
    name: "Learn and Understand Node.js (2025 Edition)",
    href: "https://www.udemy.com/certificate/UC-74dc1934-b072-47fc-90d4-926e639f5280/",
  },
  {
    issuer: "Udemy",
    name: "Understanding TypeScript",
    href: "https://www.udemy.com/certificate/UC-80cc89aa-63e4-4927-be97-a6bd0602a7b0/",
  },
  {
    issuer: "Udemy",
    name: "Mastering TypeScript (2025 Edition)",
    href: "https://www.udemy.com/certificate/UC-a2d64ce2-8140-4545-b8f0-8aa8a7ddeb64/",
  },
  {
    issuer: "Udemy",
    name: "React, Redux & Redux Saga — Master React State/Hooks",
    href: "https://www.udemy.com/certificate/UC-2f463bb6-df46-453d-aac9-33150cfaa7ac/",
  },
  {
    issuer: "Udemy",
    name: "GitLab: Pipelines, CI/CD and DevOps",
    href: "https://www.udemy.com/certificate/UC-81429ae6-d93d-4425-b1e4-2f7acdce7a09/",
  },
];
