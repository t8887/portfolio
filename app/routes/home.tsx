import { contactSection } from "~/content/contact";
import { about } from "~/content/about";
import { glance } from "~/content/glance";
import { howSection } from "~/content/how";
import { impact, impactSection } from "~/content/impact";
import { projects } from "~/content/projects";
import { roles } from "~/content/roles";
import { skills } from "~/content/skills";
import { site } from "~/content/site";
import { whySection } from "~/content/why";
import { workSection } from "~/content/work";
import { SideDots } from "~/components/layout/SideDots/SideDots";
import { GlanceCard } from "~/components/ui/GlanceCard/GlanceCard";
import { ResumeButton } from "~/components/ui/ResumeButton/ResumeButton";
import { features } from "~/config/features";
import { Contact } from "~/features/contact/Contact";
import { Hero } from "~/features/hero/Hero";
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
            <GlanceCard
              label={glance.label}
              rows={glance.rows}
              footer={
                <ResumeButton
                  href={site.links.resume}
                  label={site.labels.resume}
                  ariaLabel={site.labels.resumeAria}
                  variant="ghost"
                  size="sm"
                />
              }
            />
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
