import { Link } from "react-router";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import styles from "./Pager.module.scss";

export interface PagerLink {
  href: string;
  title: string;
}

export interface PagerProps {
  previous: PagerLink | null;
  next: PagerLink | null;
  previousLabel: string;
  nextLabel: string;
}

/** Previous / next links at the end of a detail page. */
export function Pager({ previous, next, previousLabel, nextLabel }: PagerProps) {
  if (!previous && !next) return null;

  return (
    <nav className={styles.pager}>
      {previous && (
        <Link viewTransition to={previous.href} rel="prev" className={styles.link}>
          <MonoLabel>← {previousLabel}</MonoLabel>
          <span className={styles.title}>{previous.title}</span>
        </Link>
      )}
      {next && (
        <Link viewTransition to={next.href} rel="next" className={styles.link} data-side="next">
          <MonoLabel>{nextLabel} →</MonoLabel>
          <span className={styles.title}>{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
