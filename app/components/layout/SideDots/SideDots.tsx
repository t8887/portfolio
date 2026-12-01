import type { MouseEvent } from "react";
import { useScrollSpy } from "~/hooks/use-scroll-spy";
import { scrollToSection } from "~/lib/programmatic-scroll";
import styles from "./SideDots.module.scss";

export interface SideDotsProps {
  items: { id: string; label: string }[];
  /** Accessible name of the nav landmark. */
  label: string;
}

/** Fixed right-edge section indicator (desktop only). The active dot becomes a lime bar with its label. */
export function SideDots({ items, label }: SideDotsProps) {
  const [active, activate] = useScrollSpy(items.map((item) => item.id));

  const onClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    // Let "open in new tab" style clicks behave normally.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!document.getElementById(id)) return;

    event.preventDefault();
    activate(id); // the highlight jumps straight to the clicked dot, not through the sections in between
    scrollToSection(id); // smooth scroll + replaceState; the spy and the navbar ignore it, and a newer click replaces it
  };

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
              onClick={(event) => onClick(event, item.id)}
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
