import { Eye, MapPin } from "lucide-react";
import { CountUp } from "~/components/motion/CountUp/CountUp";
import { Tag } from "~/components/ui/Tag/Tag";
import styles from "./HeroDeckGlance.module.scss";

export interface HeroDeckGlanceCard {
  kind: "facts";
  id: string;
  title: string;
  /** Pill text beside the title, e.g. "Open to work". */
  status: string;
  stats: { value: string; label: string }[];
  rows: { label: string; tags: string[] }[];
  location: string;
  availability: string;
  resume: { href: string; label: string; ariaLabel: string };
}

/** The deck's first card: title and status, three counting stats, tag rows, and where/resume. */
export function HeroDeckGlance({ card }: { card: HeroDeckGlanceCard }) {
  return (
    <div className={styles.glance}>
      <div className={styles.header}>
        <h3 className={styles.title}>{card.title}</h3>
        <span className={styles.status}>
          <span className={styles.dot} aria-hidden />
          {card.status}
        </span>
      </div>

      <ul className={styles.stats}>
        {card.stats.map((stat) => (
          <li key={stat.label} className={styles.stat}>
            <CountUp className={styles.statValue} value={stat.value} />
            <span className={styles.statLabel}>{stat.label}</span>
          </li>
        ))}
      </ul>

      <dl className={styles.rows}>
        {card.rows.map((row) => (
          <div key={row.label} className={styles.row}>
            <dt>{row.label}</dt>
            <dd>
              <ul className={styles.tags}>
                {row.tags.map((tag) => (
                  <li key={tag}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <div className={styles.footer}>
        <p className={styles.place}>
          <MapPin className={styles.pin} size={14} aria-hidden />
          {card.location} · {card.availability}
        </p>
        <a
          className={styles.resume}
          href={card.resume.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={card.resume.ariaLabel}
        >
          {card.resume.label}
          <Eye className={styles.icon} size={16} aria-hidden />
        </a>
      </div>
    </div>
  );
}
