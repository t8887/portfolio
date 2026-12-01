import type { ComponentProps, ReactNode } from "react";
import { cn } from "~/lib/cn";
import styles from "./Accordion.module.scss";

export interface AccordionProps extends Omit<ComponentProps<"details">, "title"> {
  title: ReactNode;
  /** Mono count shown beside the +/− icon, e.g. "6". */
  count?: ReactNode;
}

/** One expandable row: serif title, mono count, +/− icon, hairline divider. Built on <details>, so it works without JS. */
export function Accordion({ title, count, className, children, ...rest }: AccordionProps) {
  return (
    <details className={cn(styles.accordion, className)} {...rest}>
      <summary className={styles.summary}>
        <span className={styles.title}>{title}</span>
        {count !== undefined && <span className={styles.count}>{count}</span>}
        <span className={styles.icon} aria-hidden />
      </summary>
      <div className={styles.panel}>{children}</div>
    </details>
  );
}
