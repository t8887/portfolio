import { ArrowRight } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { Section } from "~/components/layout/Section/Section";
import { ButtonLink } from "~/components/ui/Button/ButtonLink";
import { Card } from "~/components/ui/Card/Card";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import type { ImpactItem, ImpactSection } from "~/content/types";
import styles from "./Impact.module.scss";

export interface ImpactProps {
  section: ImpactSection;
  items: ImpactItem[];
  resumeHref: string;
}

const NEXT_KEYS = ["ArrowDown", "ArrowRight"];
const PREV_KEYS = ["ArrowUp", "ArrowLeft"];
const pad = (n: number) => String(n).padStart(2, "0");

/** "What your team gets": pick a problem, see the proof. Desktop is a list + panel; mobile is swipe cards. */
export function Impact({ section, items, resumeHref }: ImpactProps) {
  const [active, setActive] = useState(0);

  // Arrow keys switch items on desktop only. On mobile the row scrolls natively.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = NEXT_KEYS.includes(event.key);
    if (!next && !PREV_KEYS.includes(event.key)) return;
    if (!window.matchMedia("(min-width: 64rem)").matches) return;

    event.preventDefault();
    const index = (active + (next ? 1 : -1) + items.length) % items.length;
    setActive(index);
    document.getElementById(`impact-tab-${items[index].id}`)?.focus();
  };

  return (
    <Section id="impact" aria-labelledby="impact-title">
      <SectionHeading
        id="impact-title"
        number={section.number}
        title={section.title}
        subtitle={section.subtitle}
      />

      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions -- arrow keys bubble up from the buttons and links inside */}
      <div className={styles.body} onKeyDown={onKeyDown}>
        <ul className={styles.titles}>
          {items.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                id={`impact-tab-${item.id}`}
                className={styles.title}
                aria-current={index === active}
                aria-controls={`impact-panel-${item.id}`}
                onClick={() => setActive(index)}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ul>

        <ul className={styles.panels}>
          {items.map((item, index) => (
            <li key={item.id} className={styles.panelItem} data-active={index === active}>
              <Card id={`impact-panel-${item.id}`} className={styles.panel} tone="charcoal">
                <MonoLabel>{item.eyebrow}</MonoLabel>
                <h3 className={styles.mobileTitle}>{item.title}</h3>
                <p className={styles.metric}>{item.metric}</p>
                <p className={styles.metricLabel}>{item.metricLabel}</p>
                <p className={styles.description}>{item.description}</p>
                <Link className={styles.link} to={`/projects/${item.projectSlug}`}>
                  {section.caseStudyLabel}
                  <ArrowRight size={16} aria-hidden />
                </Link>
                <MonoLabel className={styles.hint}>
                  {pad(index + 1)} / {pad(items.length)} · {section.switchHint}
                </MonoLabel>
              </Card>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.strip}>
        <p className={styles.closing}>{section.closing}</p>
        <ButtonLink href={resumeHref} size="sm">
          {section.resumeLabel}
        </ButtonLink>
      </div>
    </Section>
  );
}
