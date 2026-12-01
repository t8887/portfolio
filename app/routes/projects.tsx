import { Section } from "~/components/layout/Section/Section";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import { projects } from "~/content/projects";
import { projectsPage } from "~/content/projects-page";
import { ProjectsExplorer } from "~/features/projects/ProjectsExplorer";
import { buildMeta } from "~/lib/seo";

export function meta() {
  return buildMeta({ title: projectsPage.title });
}

export default function Projects() {
  return (
    <Section id="projects" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" title={projectsPage.title} subtitle={projectsPage.subtitle} />
      <ProjectsExplorer copy={projectsPage} projects={projects} />
    </Section>
  );
}
