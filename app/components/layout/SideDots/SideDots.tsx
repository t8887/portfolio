import { useScrollSpy } from "~/hooks/use-scroll-spy";
import styles from "./SideDots.module.scss";

export interface SideDotsProps {
  items: { id: string; label: string }[];
  /** Accessible name of the nav landmark. */
  label: string;
}

/** Fixed right-edge section indicator (desktop only). The active dot becomes a lime bar with its label. */
export function SideDots({ items, label }: SideDotsProps) {
  const active = useScrollSpy(items.map((item) => item.id));

  return (
    <nav className={styles.nav} aria-label={label}>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={styles.link}
              aria-label={item.label}
              aria-current={item.id === active ? "location" : undefined}
              data-active={item.id === active}
            >
              <span className={styles.label} aria-hidden>
                {item.label}
              </span>
              <span className={styles.dot} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
