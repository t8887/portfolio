import type { ProjectDetailCopy, ProjectsPageCopy } from "./types";

export const projectsPage: ProjectsPageCopy = {
  title: "Projects",
  subtitle: "Client work and personal builds.",
  kindLabel: "Show",
  kinds: { all: "All", client: "Client work", personal: "Personal builds" },
  stackLabel: "Stack",
  emptyTitle: "Nothing matches those filters.",
  emptyHint: "Try removing a tag, or start again.",
  clearLabel: "Clear filters",
};

export const projectDetailCopy: ProjectDetailCopy = {
  breadcrumbRoot: "Projects",
  breadcrumbLabel: "Breadcrumb",
  kinds: { client: "Client work", personal: "Personal build" },
  meta: { role: "Role", client: "Client", period: "Period", stack: "Stack" },
  links: { github: "GitHub", live: "Live site" },
  previous: "Previous",
  next: "Next",
  cta: { text: "Hiring for problems like this?", label: "Let's talk" },
};
