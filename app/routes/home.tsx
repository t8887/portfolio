import { contactSection } from "~/content/contact";
import { about } from "~/content/about";
import { howSection } from "~/content/how";
import { impact, impactSection } from "~/content/impact";
import { projects } from "~/content/projects";
import { roles } from "~/content/roles";
import { skills } from "~/content/skills";
import { site } from "~/content/site";
import { whySection } from "~/content/why";
import { workSection } from "~/content/work";
import { SideDots } from "~/components/layout/SideDots/SideDots";
import { features } from "~/config/features";
import { Contact } from "~/features/contact/Contact";
import { Hero } from "~/features/hero/Hero";
import { HeroAside } from "~/features/hero/HeroAside";
import { How } from "~/features/how/How";
import { Impact } from "~/features/impact/Impact";
import { Why } from "~/features/why/Why";
import { Work } from "~/features/work/Work";
import { buildMeta } from "~/lib/seo";

export function meta() {
  return buildMeta();
}

/** Routes only wire content into features. No styling or logic lives here. */
export default function Home() {
  return (
    <>
      <SideDots items={site.sections} label={site.labels.sections} />
      <Hero
        availability={site.availability}
        headline={site.hero.headline}
        roleLine={site.roleLine}
        credibility={site.hero.credibility}
        story={site.hero.story}
        resumeHref={site.links.resume}
        resumeLabel={site.hero.resumeLabel}
        talkLabel={site.hero.talkLabel}
        socials={site.socials}
        scrollPrompt={site.hero.scrollPrompt}
        email={site.email}
        location={site.location}
        // TODO(onkar): real card content once features.heroCard is switched on.
        aside={features.heroCard ? <HeroAside>TODO(onkar)</HeroAside> : undefined}
      />
      <Impact section={impactSection} items={impact} resumeHref={site.links.resume} />
      <Work
        section={workSection}
        roles={roles}
        projects={projects.filter((project) => project.featured)}
        resumeHref={site.links.resume}
      />
      <Why section={whySection} story={about.story} now={about.now} />
      <How
        section={howSection}
        execute={about.execute}
        donts={about.donts}
        skills={skills}
        projects={projects}
      />
      <Contact
        section={contactSection}
        email={site.email}
        links={[
          ...site.socials.filter((link) => !link.href.startsWith("mailto:")),
          { label: site.labels.resume, href: site.links.resume },
        ]}
        bookingHref={site.links.booking}
      />
    </>
  );
}
