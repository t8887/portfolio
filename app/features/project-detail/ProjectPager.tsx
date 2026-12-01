import { Link } from "react-router";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import styles from "./ProjectPager.module.scss";

export interface PagerLink {
  slug: string;
  title: string;
}

export interface ProjectPagerProps {
  previous: PagerLink | null;
  next: PagerLink | null;
  previousLabel: string;
  nextLabel: string;
}

/** Previous / next project links. */
export function ProjectPager({ previous, next, previousLabel, nextLabel }: ProjectPagerProps) {
  if (!previous && !next) return null;

  return (
    <nav className={styles.pager}>
      {previous && (
        <Link to={`/projects/${previous.slug}`} rel="prev" className={styles.link}>
          <MonoLabel>← {previousLabel}</MonoLabel>
          <span className={styles.title}>{previous.title}</span>
        </Link>
      )}
      {next && (
        <Link to={`/projects/${next.slug}`} rel="next" className={styles.link} data-side="next">
          <MonoLabel>{nextLabel} →</MonoLabel>
          <span className={styles.title}>{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
