import { Section } from "~/components/layout/Section/Section";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import { projects } from "~/content/projects";
import { site } from "~/content/site";
import { Hero } from "~/features/hero/Hero";
import { ProjectGrid } from "~/features/projects/ProjectGrid";
import { buildMeta } from "~/lib/seo";

export function meta() {
  return buildMeta();
}

/** Routes only wire content into features. No styling or logic lives here. */
export default function Home() {
  return (
    <>
      <Hero
        availability={site.availability}
        headline={site.hero.headline}
        roleLine={site.roleLine}
        credibility={site.hero.credibility}
        story={site.hero.story}
        resumeHref={site.links.resume}
      />
      <Section id="work" aria-labelledby="work-title">
        <SectionHeading id="work-title" number="02" title="The work" subtitle="Selected builds." />
        <ProjectGrid projects={projects.filter((project) => project.featured)} />
      </Section>
    </>
  );
}
