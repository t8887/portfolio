import { useEffect, useRef, useState } from "react";
import { cn } from "~/lib/cn";
import { frameText, splitNumber } from "~/lib/count-up";
import styles from "./CountUp.module.scss";

export interface CountUpProps {
  /** The final text, e.g. "6M+". It is what the HTML holds, so it shows as-is without JS. */
  value: string;
  /** Length of the count in milliseconds. */
  duration?: number;
  className?: string;
}

/**
 * Counts a number up from zero the first time it scrolls into view, then stays put. Skipped for reduced
 * motion and for values with no number. Screen readers get the final value only, never the moving one.
 */
export function CountUp({ value, duration = 800, className }: CountUpProps) {
  const [text, setText] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    const parts = splitNumber(value);
    if (!node || !parts || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = (now - start) / duration;
        setText(frameText(parts, progress));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setText(value);
    };
  }, [value, duration]);

  return (
    <span className={cn(styles.count, className)}>
      <span ref={ref} aria-hidden>
        {text}
      </span>
      <span className={styles.sr}>{value}</span>
    </span>
  );
}
