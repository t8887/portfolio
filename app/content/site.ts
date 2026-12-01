import type { Site } from "./types";

const email = "onkarsawant87@gmail.com";
const links = {
  linkedin: "https://www.linkedin.com/in/os87",
  github: "https://github.com/t8887",
  resume: "/resume/Onkar-Sawant-Resume.pdf",
};

const socials = [
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
  { label: "Email", href: `mailto:${email}` },
];

export const site: Site = {
  name: "Onkar Sawant",
  shortName: "Onkar",
  roleLine: "Senior Software Engineer — Node.js, TypeScript & AWS serverless",
  location: "Pune, India",
  availability: "Open to full-time · Immediate joiner · Pune, India",
  email,
  links,
  hero: {
    headline: "Hey, I'm Onkar. I design serverless backends that hold up at scale.",
    credibility: "~6 yrs · Reapmind · iProgrammer",
    story: "TODO(onkar): 2–3 line origin story.",
    resumeLabel: "Download r�sum�",
    talkLabel: "Let's talk",
    scrollPrompt: "Hiring? See what your team gets",
  },
  socials,
  sections: [
    { id: "hero", label: "Intro" },
    { id: "impact", label: "What you get" },
    { id: "work", label: "The work" },
    { id: "why", label: "Why I build" },
    { id: "how", label: "How I work" },
    { id: "contact", label: "Let's talk" },
  ],
  nav: [
    { label: "Home", href: "/" },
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
      {
        title: "Elsewhere",
        links: socials,
      },
      { title: "R�sum�", links: [{ label: "Download PDF", href: links.resume }] },
    ],
  },
  labels: {
    skipToContent: "Skip to content",
    home: "Onkar Sawant, home",
    backToTop: "Back to top",
    lastUpdated: "Last updated",
    sections: "Sections",
    resume: "Résumé",
  },
  seo: {
    title: "Onkar Sawant · Senior Backend Engineer",
    description: "Senior software engineer building Node.js and AWS serverless backends.",
    url: "https://TODO-domain",
    ogImage: "/og.png",
  },
};
