import type { HeroDeckContent } from "./types";

/** The hero's stack of cards. Card 1 repeats facts stated elsewhere on the site; cards 2–5 are résumé results. */
export const heroDeck: HeroDeckContent = {
  label: "Highlights",
  cards: [
    {
      kind: "facts",
      id: "glance",
      title: "At a glance",
      rows: [
        { label: "Experience", value: "5+ years" },
        { label: "Scale", value: "Platforms serving 6M+ users" },
        { label: "Led", value: "8 senior engineers" },
        { label: "Focus", value: "Node.js, TypeScript, AWS serverless" },
        { label: "Data", value: "MySQL, MongoDB, OpenSearch, Redis" },
        { label: "Based", value: "Pune · Immediate joiner" },
      ],
    },
    {
      kind: "stat",
      id: "faster-app",
      value: "35%",
      title: "Faster application",
      line: "Optimised server performance for a faster, smoother experience for users.",
    },
    {
      kind: "stat",
      id: "aws-bill",
      value: "25%",
      title: "Lower AWS bill",
      line: "Cut AWS spend with no loss in performance.",
    },
    {
      kind: "stat",
      id: "data-processing",
      value: "25%",
      title: "Faster data processing",
      line: "Redesigned the API architecture behind a data pipeline.",
    },
    {
      kind: "stat",
      id: "team",
      value: "20%",
      title: "Stronger team",
      line: "Structured mentoring lifted team skill and productivity over 6 months.",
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
  },
};
