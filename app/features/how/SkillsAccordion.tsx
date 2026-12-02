import { ArrowDown } from "lucide-react";
import { useState } from "react";
import { Reveal } from "~/components/motion/Reveal/Reveal";
import { Accordion } from "~/components/ui/Accordion/Accordion";
import type { HowSection, SkillGroup } from "~/content/types";
import { SkillChip } from "./SkillChip";
import styles from "./SkillsAccordion.module.scss";

export interface SkillsAccordionProps {
  section: HowSection;
  groups: SkillGroup[];
  titles: Record<string, string>;
}

/** Skill groups as an accordion, with a toggle that shows every chip's projects inline. */
export function SkillsAccordion({ section, groups, titles }: SkillsAccordionProps) {
  const [inline, setInline] = useState(false);

  return (
    <Reveal>
      <div className={styles.head}>
        <h3 className={styles.label}>{section.skillsLabel}</h3>
        <button
          type="button"
          className={styles.toggle}
          aria-pressed={inline}
          onClick={() => setInline(!inline)}
        >
          {section.usageToggleLabel}
        </button>
      </div>
      {groups.map((group) => (
        <Accordion
          key={group.name}
          title={group.name}
          count={group.skills.length}
          open={inline ? true : undefined}
        >
          <ul className={styles.chips}>
            {group.skills.map((skill) => (
              <li key={skill.name}>
                <SkillChip skill={skill} titles={titles} usedInLabel={section.usedInLabel} inline={inline} />
              </li>
            ))}
          </ul>
        </Accordion>
      ))}
      <a className={styles["cert-link"]} href={section.certificationsHref}>
        {section.certificationsLinkLabel}
        <ArrowDown size={16} aria-hidden />
      </a>
    </Reveal>
  );
}
