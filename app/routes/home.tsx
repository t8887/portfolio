import { contactSection } from "~/content/contact";
import { about } from "~/content/about";
import { heroDeck } from "~/content/deck";
import { howSection } from "~/content/how";
import { impact, impactSection } from "~/content/impact";
import { certifications, inProgress, learningSection } from "~/content/learning";
import { projects } from "~/content/projects";
import { education, roles } from "~/content/roles";
import { skills } from "~/content/skills";
import { site } from "~/content/site";
import { whySection } from "~/content/why";
import { workSection } from "~/content/work";
import { SideDots } from "~/components/layout/SideDots/SideDots";
import { HeroDeck } from "~/components/ui/HeroDeck/HeroDeck";
import { features } from "~/config/features";
import { Contact } from "~/features/contact/Contact";
import { Hero } from "~/features/hero/Hero";
import { How } from "~/features/how/How";
import { Impact } from "~/features/impact/Impact";
import { Learning } from "~/features/learning/Learning";
import { Why } from "~/features/why/Why";
import { Work } from "~/features/work/Work";
import { buildMeta } from "~/lib/seo";

export function meta() {
  return buildMeta();
}

/** Routes only wire content into features. No styling or logic lives here. */
export default function Home() {
  // "Used in" and role-card links show the client where there is one, else the project title.
  const projectNames = Object.fromEntries(
    projects.map((project) => [project.slug, project.client ?? project.title]),
  );

  return (
    <>
      <SideDots items={site.sections} label={site.labels.sections} />
      <Hero
        availability={site.availability}
        badgeId={site.status.heroBadgeId}
        headline={site.hero.headline}
        roleLine={site.roleLine}
        credibility={site.hero.credibility}
        story={site.hero.story}
        resume={{ href: site.links.resume, label: site.labels.resume, ariaLabel: site.labels.resumeAria }}
        talkLabel={site.hero.talkLabel}
        socials={site.socials}
        scrollPrompt={site.hero.scrollPrompt}
        email={site.email}
        location={site.location}
        aside={
          features.heroCard ? (
            <HeroDeck label={heroDeck.label} cards={heroDeck.cards} labels={heroDeck.labels} />
          ) : undefined
        }
      />
      <Impact
        section={impactSection}
        items={impact}
        resume={{ href: site.links.resume, label: site.labels.resume, ariaLabel: site.labels.resumeAria }}
      />
      <Work
        section={workSection}
        roles={roles}
        education={education}
        projectNames={projectNames}
        projects={projects.filter((project) => project.featured)}
        resumeHref={site.links.resume}
      />
      <Why section={whySection} story={about.story} now={about.now} />
      <How
        section={howSection}
        execute={about.execute}
        donts={about.donts}
        skills={skills}
        projectNames={projectNames}
      />
      <Learning
        section={learningSection}
        education={education}
        inProgress={inProgress}
        certifications={certifications}
      />
      <Contact
        section={contactSection}
        email={site.email}
        socials={site.socials.filter((link) => link.kind !== "email")}
        resume={{
          href: site.links.resume,
          label: site.labels.resume,
          ariaLabel: site.labels.resumeAria,
          updated: site.resume.updated,
        }}
        bookingHref={site.links.booking}
      />
    </>
  );
}
