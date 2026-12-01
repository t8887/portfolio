import { Section } from "~/components/layout/Section/Section";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import { projects } from "~/content/projects";
import { ProjectGrid } from "~/features/projects/ProjectGrid";
import { buildMeta } from "~/lib/seo";

export function meta() {
  return buildMeta({ title: "Projects" });
}

export default function Projects() {
  return (
    <Section id="projects" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" title="Projects" subtitle="Client work and personal builds." />
      <ProjectGrid projects={projects} />
    </Section>
  );
}
