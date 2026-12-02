import { Section } from "~/components/layout/Section/Section";
import { Reveal } from "~/components/motion/Reveal/Reveal";
import { Card } from "~/components/ui/Card/Card";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import { StatusPill } from "~/components/ui/StatusPill/StatusPill";
import type { Certification, Education, LearningItem, LearningSection } from "~/content/types";
import { CertificationGroups } from "./CertificationGroups";
import styles from "./Learning.module.scss";

export interface LearningProps {
  section: LearningSection;
  education: Education;
  inProgress: LearningItem[];
  certifications: Certification[];
}

/** "05 Always learning": education and in-progress study side by side, completed certificates below. */
export function Learning({ section, education, inProgress, certifications }: LearningProps) {
  return (
    <Section id="learning" aria-labelledby="learning-title">
      <SectionHeading
        id="learning-title"
        number={section.number}
        title={section.title}
        subtitle={section.subtitle}
      />

      <div className={styles.top}>
        <Reveal className={styles.fill}>
          <Card tone="olive" className={styles.education}>
            <MonoLabel>{section.educationLabel}</MonoLabel>
            <h3 className={styles.degree}>{education.degreeFull}</h3>
            <p>
              <a href={education.institutionUrl} target="_blank" rel="noopener noreferrer">
                {education.institution}
              </a>
              , {education.location}
            </p>
            <MonoLabel className={styles.meta}>
              {education.period} · {section.cgpaLabel} {education.cgpa}
            </MonoLabel>
          </Card>
        </Reveal>

        <Reveal index={1}>
          <h3 className={styles.label}>{section.inProgressLabel}</h3>
          <ul className={styles.list}>
            {inProgress.map((item) => (
              <li key={item.text} className={styles.item}>
                <span className={styles["item-text"]}>
                  {item.text}
                  {item.note && <span className={styles.note}>{item.note}</span>}
                </span>
                <StatusPill status={item.status} className={styles.pill} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal>
        <h3 className={styles.label}>{section.completedLabel}</h3>
        <CertificationGroups items={certifications} verifyLabel={section.verifyLabel} />
      </Reveal>
    </Section>
  );
}
