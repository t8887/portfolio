import type { CSSProperties } from "react";
import { useScrollProgress } from "~/hooks/use-scroll-progress";
import styles from "./ScrollProgress.module.scss";

/** A 2px accent bar fixed to the top of the viewport, filling as the page scrolls. */
export function ScrollProgress() {
  const progress = useScrollProgress();

  return <div className={styles.bar} style={{ "--progress": progress } as CSSProperties} aria-hidden />;
}
