import { Section } from "~/components/layout/Section/Section";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import type { About, HowSection, SkillGroup } from "~/content/types";
import styles from "./How.module.scss";
import { PrincipleList } from "./PrincipleList";
import { SkillsAccordion } from "./SkillsAccordion";

export interface HowProps {
  section: HowSection;
  execute: About["execute"];
  donts: About["donts"];
  skills: SkillGroup[];
  /** slug → display name, for the "Used in" links. */
  projectNames: Record<string, string>;
}

/** "04 How I work": sticky heading on the left; principles, don'ts and skills on the right. */
export function How({ section, execute, donts, skills, projectNames }: HowProps) {
  return (
    <Section id="how" aria-labelledby="how-title">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <SectionHeading
            id="how-title"
            number={section.number}
            title={section.title}
            subtitle={section.subtitle}
          />
        </div>
        <div className={styles.blocks}>
          <PrincipleList title={section.executeLabel} items={execute} />
          <PrincipleList title={section.dontsLabel} items={donts} />
          <SkillsAccordion section={section} groups={skills} titles={projectNames} />
        </div>
      </div>
    </Section>
  );
}
