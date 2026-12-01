import { ArrowUp } from "lucide-react";
import type { CSSProperties } from "react";
import { useScrollProgress } from "~/hooks/use-scroll-progress";
import { useScrolledPast } from "~/hooks/use-scrolled-past";
import styles from "./BackToTop.module.scss";

const SHOW_AFTER_PX = 600;
const RADIUS = 18;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export interface BackToTopProps {
  /** Accessible name, e.g. "Back to top". */
  label: string;
}

/** Fixed bottom-left button with a progress ring. Appears after 600px of scrolling. */
export function BackToTop({ label }: BackToTopProps) {
  const progress = useScrollProgress();
  const visible = useScrolledPast(SHOW_AFTER_PX);

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className={styles.button}
      data-visible={visible}
      aria-label={label}
      tabIndex={visible ? 0 : -1}
      onClick={scrollToTop}
      style={{ "--progress": progress } as CSSProperties}
    >
      <svg className={styles.ring} viewBox="0 0 40 40" aria-hidden>
        <circle className={styles.track} cx="20" cy="20" r={RADIUS} />
        <circle
          className={styles.value}
          cx="20"
          cy="20"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>
      <ArrowUp size={16} aria-hidden />
    </button>
  );
}
