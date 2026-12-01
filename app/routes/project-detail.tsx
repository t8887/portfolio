import { data } from "react-router";
import { projectDetailCopy } from "~/content/projects-page";
import { projects } from "~/content/projects";
import { ProjectDetail } from "~/features/project-detail/ProjectDetail";
import { getProjectBodyHtml } from "~/lib/content.server";
import { buildMeta } from "~/lib/seo";
import type { Route } from "./+types/project-detail";

/** Runs at build time only (pre-rendering). The browser receives the result. */
export async function loader({ params }: Route.LoaderArgs) {
  const index = projects.findIndex((item) => item.slug === params.slug);
  if (index === -1) throw data("Project not found", { status: 404 });

  const project = projects[index];
  const link = (item: (typeof projects)[number] | undefined) =>
    item ? { href: `/projects/${item.slug}`, title: item.title } : null;
  const html = await getProjectBodyHtml(project.slug);

  return { project, html, previous: link(projects[index - 1]), next: link(projects[index + 1]) };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return buildMeta({ title: loaderData?.project.title, description: loaderData?.project.summary });
}

export default function ProjectDetailPage({ loaderData }: Route.ComponentProps) {
  return <ProjectDetail copy={projectDetailCopy} contactHref="/#contact" {...loaderData} />;
}
