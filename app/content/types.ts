/**
 * The shape of every piece of content on the site.
 * Content files (site.ts, projects.ts, …) must satisfy these types, so a typo
 * or missing field fails `npm run typecheck` instead of breaking a page.
 */

export type Tone = "olive" | "charcoal" | "lime";
export type Status = "live" | "in-progress" | "next";

/** Icons the navbar can show in a dropdown tile. Mapped to lucide icons inside the Navbar component. */
export type NavIconName = "layers" | "briefcase" | "heart" | "wrench" | "mail";

export type SocialKind = "linkedin" | "github" | "email";

/** A contact channel shown with an icon (see the SocialLinks component). */
export interface SocialLink {
  kind: SocialKind;
  /** Accessible name and visible label, e.g. "LinkedIn". */
  label: string;
  href: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface Site {
  name: string;
  shortName: string;
  roleLine: string;
  location: string;
  availability: string;
  email: string;
  links: { linkedin: string; github: string; email: string; resume: string; booking?: string };
  hero: {
    headline: string;
    credibility: string;
    story: string;
    talkLabel: string;
    /** Bottom strip, left: links to #impact. */
    scrollPrompt: string;
  };
  /** LinkedIn / GitHub / email, shared by the hero and the footer. */
  socials: SocialLink[];
  nav: Link[];
  /**
   * Home-page sections, in order. Drives the SideDots scroll-spy. Sections with a description and
   * icon also appear in the navbar's "Work" dropdown.
   */
  sections: { id: string; label: string; description?: string; icon?: NavIconName }[];
  /** The "Open to work" pill in the navbar. */
  status: {
    label: string;
    /** Revealed on hover/focus: "Full-time · Immediate joiner". */
    detail: string;
    /** Accessible name, e.g. "Open to work: full-time, immediate joiner". */
    ariaLabel: string;
    /** Home section the pill links to. */
    sectionId: string;
    /** id of the hero badge; the pill stays hidden while that badge is on screen. */
    heroBadgeId: string;
  };
  /** Details of the PDF that `links.resume` points to. */
  resume: { updated: string };
  footer: {
    /** Own tagline. Leave undefined until written: the footer hides it. */
    tagline?: string;
    columns: { title: string; links: Link[] }[];
    elsewhereTitle: string;
    resumeTitle: string;
  };
  labels: {
    skipToContent: string;
    home: string;
    backToTop: string;
    lastUpdated: string;
    sections: string;
    resume: string;
    resumeAria: string;
    work: string;
    openMenu: string;
    closeMenu: string;
  };
  seo: { title: string; description: string; url: string; ogImage: string };
}

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  kind: "client" | "personal";
  title: string;
  /** Real client name. Only set when you are allowed to show it publicly. */
  client?: string;
  /** Anonymized label shown when `client` is not set. */
  clientDisplay?: string;
  period: string;
  role: string;
  summary: string;
  stack: string[];
  metrics: Metric[];
  links?: { github?: string; live?: string };
  status?: Status;
  featured?: boolean;
  tone: Tone;
  // Long-form body: app/content/projects/<slug>.md
}

/** Front matter at the top of every app/content/notes/<slug>.md file. */
export interface NoteMeta {
  title: string;
  date: string; // ISO, e.g. "2026-12-01"
  tags: string[];
  summary: string;
  draft?: boolean;
}

/** One "problem on your roadmap" in the home page's "What your team gets" section. */
export interface ImpactItem {
  id: string;
  title: string;
  /** Mono eyebrow, e.g. "Construction SaaS · Search". */
  eyebrow: string;
  /** The giant number, e.g. "6M". */
  metric: string;
  metricLabel: string;
  /** One or two sentences. */
  description: string;
  /** Must match a `Project.slug`. */
  projectSlug: string;
}

/** Section-level copy for "01 What your team gets". */
export interface ImpactSection {
  number: string;
  title: string;
  subtitle: string;
  caseStudyLabel: string;
  /** Desktop hint after the counter, e.g. "↑ ↓ to switch". */
  switchHint: string;
  /** Bottom strip text. */
  closing: string;
}

export interface Role {
  company: string;
  title: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM" or "present" */
  end: string;
  location: string;
  /** Three lines at most. */
  summary: string;
  tone: Tone;
}

export interface Skill {
  name: string;
  /** Project slugs where this skill was used. Shown in the "Used in" tooltip. */
  usedIn: string[];
}

export interface SkillGroup {
  name: string;
  skills: Skill[];
}

export interface Principle {
  title: string;
  detail?: string;
}

export interface About {
  /** Origin story, one string per paragraph. */
  story: string[];
  /** The "Right now" list: groups of items, each with a status pill. */
  now: { label: string; items: { text: string; status: Status }[] }[];
  /** "How I execute" */
  execute: Principle[];
  /** "The don'ts" */
  donts: Principle[];
}

/** Section-level copy for "02 The work". */
export interface WorkSection {
  number: string;
  title: string;
  subtitle: string;
  rolesLabel: string;
  /** Link to the resume PDF, shown under the role cards. */
  historyLabel: string;
  buildsLabel: string;
  allProjectsLabel: string;
}

/** Section-level copy for "03 Why I build". */
export interface WhySection {
  number: string;
  title: string;
  subtitle: string;
  nowLabel: string;
}

/** Section-level copy for "04 How I work". */
export interface HowSection {
  number: string;
  title: string;
  subtitle: string;
  executeLabel: string;
  dontsLabel: string;
  skillsLabel: string;
  /** Toggle that shows each skill's projects inline instead of in a tooltip. */
  usageToggleLabel: string;
  /** Prefix in the tooltip and inline usage, e.g. "Used in". */
  usedInLabel: string;
}

/** Section-level copy for "05 Let's talk". */
export interface ContactSection {
  number: string;
  title: string;
  /** One line under the heading. */
  line: string;
  copyLabel: string;
  copiedLabel: string;
  /** The resume card in the right column. */
  resume: { title: string; format: string; updated: string };
  /** Only shown when `site.links.booking` is set. */
  booking: { title: string; cta: string };
}

/** Copy for the /projects index. */
export interface ProjectsPageCopy {
  title: string;
  subtitle: string;
  kindLabel: string;
  kinds: { all: string; client: string; personal: string };
  stackLabel: string;
  emptyTitle: string;
  emptyHint: string;
  clearLabel: string;
}

/** Copy for /projects/:slug. */
export interface ProjectDetailCopy {
  breadcrumbRoot: string;
  breadcrumbLabel: string;
  kinds: { client: string; personal: string };
  meta: { role: string; client: string; period: string; stack: string };
  links: { github: string; live: string };
  previous: string;
  next: string;
  cta: { text: string; label: string };
}

/** Copy for the /notes index. */
export interface NotesPageCopy {
  title: string;
  subtitle: string;
  searchLabel: string;
  searchPlaceholder: string;
  tagsLabel: string;
  /** Shown when no note is published at all. */
  noneTitle: string;
  emptyTitle: string;
  emptyHint: string;
  clearLabel: string;
  /** "min read", appended to the number of minutes. */
  readTime: string;
}

/** Copy for /notes/:slug. */
export interface NoteDetailCopy {
  breadcrumbRoot: string;
  breadcrumbLabel: string;
  tocLabel: string;
  newer: string;
  older: string;
  readTime: string;
}

/** The hero's "At a glance" card: a label and a short list of label/value facts. */
export interface Glance {
  label: string;
  rows: { label: string; value: string }[];
}
