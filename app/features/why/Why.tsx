import { Section } from "~/components/layout/Section/Section";
import { Reveal } from "~/components/motion/Reveal/Reveal";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import { StatusPill } from "~/components/ui/StatusPill/StatusPill";
import type { About, WhySection } from "~/content/types";
import styles from "./Why.module.scss";

export interface WhyProps {
  section: WhySection;
  story: About["story"];
  now: About["now"];
}

/** "03 Why I build": the origin story beside a "Right now" list. */
export function Why({ section, story, now }: WhyProps) {
  return (
    <Section id="why" aria-labelledby="why-title">
      <SectionHeading
        id="why-title"
        number={section.number}
        title={section.title}
        subtitle={section.subtitle}
      />

      <div className={styles.body}>
        <Reveal className={styles.story}>
          {story.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </Reveal>

        <Reveal className={styles.nowWrap}>
          <aside className={styles.now} aria-label={section.nowLabel}>
            <MonoLabel>{section.nowLabel}</MonoLabel>
            {now.map((group) => (
              <div key={group.label} className={styles.group}>
                <h3 className={styles.groupLabel}>{group.label}</h3>
                <ul className={styles.list}>
                  {group.items.map((item) => (
                    <li key={item.text} className={styles.item}>
                      <span className={styles.itemText}>{item.text}</span>
                      <StatusPill status={item.status} className={styles.pill} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
