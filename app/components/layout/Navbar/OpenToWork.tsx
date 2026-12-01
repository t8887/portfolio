import type { MouseEvent } from "react";
import { Link } from "react-router";
import { scrollToSection } from "~/lib/programmatic-scroll";
import styles from "./OpenToWork.module.scss";

export interface OpenToWorkProps {
  /** "Open to work" */
  label: string;
  /** Revealed on hover/focus from lg up: "Full-time · Immediate joiner". */
  detail: string;
  /** Accessible name; includes the full status text. */
  ariaLabel: string;
  /** Id of the section the pill links to, e.g. "contact". */
  sectionId: string;
  /** True on the home page, where the section is on the same page. */
  onHome: boolean;
  /** Hidden (and unfocusable) while the hero's own badge is on screen. It keeps its space, so nothing shifts. */
  hidden: boolean;
}

/**
 * Status pill beside the wordmark. Below md it is just the pulsing dot. On the home page a click scrolls to the
 * section with the shared helper (smooth, replaceState); from other pages it goes to "/#contact".
 */
export function OpenToWork({ label, detail, ariaLabel, sectionId, onHome, hidden }: OpenToWorkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onHome || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    if (scrollToSection(sectionId)) event.preventDefault();
  };

  return (
    <Link
      to={`/#${sectionId}`}
      viewTransition={!onHome}
      className={styles.pill}
      data-hidden={hidden}
      aria-label={ariaLabel}
      title={`${label} · ${detail}`}
      onClick={onClick}
    >
      <span className={styles.dot} aria-hidden />
      <span className={styles.label}>{label}</span>
      <span className={styles.extra} aria-hidden>
        &nbsp;· {detail}
      </span>
    </Link>
  );
}
