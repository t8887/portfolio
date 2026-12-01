import { site } from "./site";
import type { Glance } from "./types";

/** Facts for the hero's "At a glance" card. Only things already stated elsewhere on the site. */
export const glance: Glance = {
  label: "At a glance",
  rows: [
    { label: "Experience", value: "~5 years" },
    { label: "Focus", value: "Node.js, TypeScript, AWS serverless" },
    { label: "Data", value: "MySQL, MongoDB, OpenSearch" },
    { label: "Location", value: site.location },
    { label: "Availability", value: "Immediate joiner (full-time)" },
  ],
};
