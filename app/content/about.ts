import type { About } from "./types";

export const about: About = {
  story: ["TODO(onkar): origin story, 2–3 short paragraphs."],
  now: [
    {
      label: "Learning",
      items: [
        { text: "AWS Solutions Architect Associate", status: "in-progress" },
        { text: "Data structures & algorithms", status: "in-progress" },
        { text: "Backend protocols & databases (Hussein Nasser)", status: "in-progress" },
        { text: "Design patterns in TypeScript", status: "in-progress" },
      ],
    },
    {
      label: "Building",
      items: [
        { text: "This portfolio", status: "live" },
        { text: "PrepVerse", status: "in-progress" },
      ],
    },
  ],
  // TODO(onkar): edit both lists; these are drafts from PLAN.md §5.1.
  execute: [
    { title: "Measure before optimizing" },
    { title: "If it isn't in code (IaC, migrations, config), it doesn't exist" },
    { title: "Make failure boring: idempotency, retries, dead-letter queues" },
    { title: "Ship small and often, behind flags when it's risky" },
    { title: "Leave a runbook, so the next person isn't paged for my code" },
  ],
  donts: [
    { title: "No deploy without automated checks" },
    { title: "No silent failures. Everything logs, alerts or retries" },
    { title: "No clever code where boring code works" },
    { title: "No hand-edited production config" },
    { title: 'No "works on my machine"' },
  ],
};
