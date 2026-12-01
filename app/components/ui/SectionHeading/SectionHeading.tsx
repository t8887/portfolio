import { Reveal } from "~/components/motion/Reveal/Reveal";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import styles from "./SectionHeading.module.scss";

export interface SectionHeadingProps {
  /** Big faded number behind the title, e.g. "01". Omit for unnumbered sections. */
  number?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** id for the <h2>, so the section can use aria-labelledby. */
  id?: string;
}

export function SectionHeading({ number, eyebrow, title, subtitle, id }: SectionHeadingProps) {
  return (
    <Reveal>
      <header className={styles.heading}>
        {number && (
          <span className={styles.number} aria-hidden="true">
            {number}
          </span>
        )}
        {eyebrow && <MonoLabel>{eyebrow}</MonoLabel>}
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </header>
    </Reveal>
  );
}
