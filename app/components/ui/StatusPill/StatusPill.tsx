import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";
import styles from "./StatusPill.module.scss";

export type StatusPillStatus = "live" | "in-progress" | "next";

const labels: Record<StatusPillStatus, string> = {
  live: "Live",
  "in-progress": "In progress",
  next: "Next",
};

export interface StatusPillProps extends ComponentProps<"span"> {
  status: StatusPillStatus;
}

/** Mono label with a status dot: LIVE (lime), IN PROGRESS (soft), NEXT (muted). */
export function StatusPill({ status, className, ...rest }: StatusPillProps) {
  return (
    <span className={cn(styles.pill, className)} data-status={status} {...rest}>
      <span className={styles.dot} aria-hidden />
      {labels[status]}
    </span>
  );
}
