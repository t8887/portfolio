import type { Site, SocialLink } from "./types";

const email = "onkarsawant87@gmail.com";
const links = {
  linkedin: "https://www.linkedin.com/in/os87",
  github: "https://github.com/t8887",
  email: `mailto:${email}`,
  // Shared Google Drive link. The resume is view-only: it opens in a new tab.
  resume: "https://drive.google.com/file/d/1a9bF5ICI2abPf5sgjJNlfiyesraMXFYU/view",
};

const socials: SocialLink[] = [
  { kind: "linkedin", label: "LinkedIn", href: links.linkedin },
  { kind: "github", label: "GitHub", href: links.github },
  { kind: "email", label: "Email", href: links.email },
];

export const site: Site = {
  name: "Onkar Sawant",
  shortName: "Onkar",
  roleLine: "Senior Software Engineer — Node.js, TypeScript, AWS serverless & agentic AI",
  location: "Pune, India",
  availability: "Open to full-time · Immediate joiner · Pune, India",
  email,
  links,
  hero: {
    headline: "Hey, I'm Onkar. I like making slow, messy systems simple and fast.",
    credibility: "5+ yrs at LTIMindtree, iProgrammer & more · Clients: UltraTech, P&G, EY",
    story:
      "I started in 2021 shipping a telemedicine app as a MERN developer. Since then I've moved search for a 6M-user construction platform onto OpenSearch, cut its deploys by 40%, and moved EY's audit agents to GPT-5.1 without breaking a single workflow.",
    talkLabel: "Let's talk",
    scrollPrompt: "Hiring? See what your team gets",
  },
  socials,
  status: {
    label: "Open to work",
    detail: "Full-time · Immediate joiner",
    ariaLabel: "Open to work: full-time, immediate joiner",
    sectionId: "contact",
    heroBadgeId: "hero-availability",
  },
  // TODO(onkar): set `updated` (ISO date, e.g. "2026-12-01") to when the PDF was last revised.
  resume: { updated: "TODO(onkar)" },
  sections: [
    { id: "hero", label: "Intro" },
    {
      id: "impact",
      label: "What you get",
      description: "The problems on your roadmap, and the work that solved them.",
      icon: "layers",
    },
    {
      id: "work",
      label: "The work",
      description: "Where I've worked and what I've built.",
      icon: "briefcase",
    },
    {
      id: "why",
      label: "Why I build",
      description: "What got me into backend work, and what I'm learning now.",
      icon: "heart",
    },
    {
      id: "how",
      label: "How I work",
      description: "My habits, my don'ts and the tools I use.",
      icon: "wrench",
    },
    {
      id: "learning",
      label: "Always learning",
      description: "Where I studied, what I've completed and what I'm working on now.",
      icon: "graduation",
    },
    { id: "contact", label: "Let's talk", description: "Email, resume and where to find me.", icon: "mail" },
  ],
  nav: [
    { label: "Projects", href: "/projects" },
    { label: "Notes", href: "/notes" },
  ],
  footer: {
    // TODO(onkar): footer tagline (set `tagline` here; the footer shows it once it exists).
    columns: [
      {
        title: "Site",
        links: [
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: "Notes", href: "/notes" },
          { label: "Contact", href: "/#contact" },
        ],
      },
    ],
    elsewhereTitle: "Elsewhere",
    resumeTitle: "Resume",
  },
  labels: {
    skipToContent: "Skip to content",
    home: "Onkar Sawant, home",
    backToTop: "Back to top",
    lastUpdated: "Last updated",
    sections: "Sections",
    resume: "Resume",
    resumeAria: "View resume (opens in a new tab)",
    work: "Work",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  seo: {
    title: "Onkar Sawant · Senior Backend Engineer (Node.js, AWS, AI)",
    description:
      "Senior software engineer with 5+ years building Node.js backends on AWS serverless, for products used by 6M+ people. Shipped for UltraTech, P&G and EY. Open to full-time roles.",
    url: "https://TODO-domain",
    ogImage: "/og.png",
  },
};
