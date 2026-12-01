import { data } from "react-router";
import { Section } from "~/components/layout/Section/Section";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import { projects } from "~/content/projects";
import { getProjectBodyHtml } from "~/lib/content.server";
import { buildMeta } from "~/lib/seo";
import type { Route } from "./+types/project-detail";

/** Runs at build time only (pre-rendering). The browser receives the result. */
export async function loader({ params }: Route.LoaderArgs) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) throw data("Project not found", { status: 404 });
  const html = await getProjectBodyHtml(project.slug);
  return { project, html };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return buildMeta({ title: loaderData?.project.title, description: loaderData?.project.summary });
}

export default function ProjectDetail({ loaderData }: Route.ComponentProps) {
  const { project, html } = loaderData;

  return (
    <Section id="project" aria-labelledby="project-title">
      <MonoLabel>{project.kind === "client" ? "Client work" : "Personal build"}</MonoLabel>
      <SectionHeading id="project-title" title={project.title} subtitle={project.summary} />
      {html && <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />}
    </Section>
  );
}
