import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { Tag } from "~/components/ui/Tag/Tag";
import styles from "./HeroDeckCardBody.module.scss";
import { HeroDeckGlance, type HeroDeckGlanceCard } from "./HeroDeckGlance";

export type HeroDeckCard =
  | HeroDeckGlanceCard
  | {
      kind: "stat";
      id: string;
      title: string;
      metric: string;
      metricLabel: string;
      points: string[];
      where: string;
      stack: string[];
      projectSlug: string;
    };

export interface HeroDeckCardBodyProps {
  card: HeroDeckCard;
  /** Link text to a result card's case study. */
  caseStudyLabel: string;
}

/** What one HeroDeck card shows: the "At a glance" card, or a result with its metric, points, stack and case-study link. */
export function HeroDeckCardBody({ card, caseStudyLabel }: HeroDeckCardBodyProps) {
  if (card.kind === "facts") return <HeroDeckGlance card={card} />;

  return (
    <div className={styles.body}>
      <p className={styles.metricRow}>
        <span className={styles.metric}>{card.metric}</span>
        <span className={styles.metricLabel}>{card.metricLabel}</span>
      </p>
      <h3 className={styles.title}>{card.title}</h3>
      <ul className={styles.points}>
        {card.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className={styles.footer}>
        <MonoLabel className={styles.where}>{card.where}</MonoLabel>
        <ul className={styles.stack}>
          {card.stack.map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>
        <Link viewTransition className={styles.link} to={`/projects/${card.projectSlug}`}>
          {caseStudyLabel}
          <ArrowRight className={styles.arrow} size={16} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
