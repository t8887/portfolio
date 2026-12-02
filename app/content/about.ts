import type { About } from "./types";

export const about: About = {
  // Draft for Onkar to edit.
  story: [
    "For me, coding and problem solving is love. The hours disappear when a hard problem finally gives way, and that feeling hasn't faded since I started.",
    "I began in 2021 as a MERN developer on a telemedicine platform. Since then I've worked on a construction platform used by 6M+ people, a commerce migration for P&G, and AI agents that EY's internal auditors use.",
    "The work I enjoy most is the same every time: take something slow, fragile or expensive and leave it fast, safe and cheaper to run. That's what I'm looking for next.",
  ],
  now: [
    {
      label: "Building",
      items: [
        { text: "This portfolio", status: "live" },
        { text: "Notes on backend engineering", status: "in-progress" },
        { text: "PrepVerse", status: "in-progress" },
      ],
    },
    {
      label: "Next",
      items: [{ text: "A full-time senior backend role: Node.js, AWS, AI products", status: "next" }],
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
