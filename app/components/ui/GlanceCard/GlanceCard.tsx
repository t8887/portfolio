import type { ReactNode } from "react";
import { Card } from "~/components/ui/Card/Card";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { cn } from "~/lib/cn";
import styles from "./GlanceCard.module.scss";

export interface GlanceCardProps {
  /** Heading shown beside the pulsing dot, e.g. "At a glance". */
  label: string;
  rows: { label: string; value: string }[];
  /** Optional last row, e.g. a link. */
  footer?: ReactNode;
  className?: string;
}

/** A charcoal facts card with a tilted olive card behind it. Hovering straightens the stack. */
export function GlanceCard({ label, rows, footer, className }: GlanceCardProps) {
  return (
    <div className={cn(styles.stack, className)}>
      <Card tone="charcoal" className={styles.card}>
        <p className={styles.heading}>
          <span className={styles.dot} aria-hidden />
          <MonoLabel>{label}</MonoLabel>
        </p>
        <dl className={styles.rows}>
          {rows.map((row) => (
            <div key={row.label} className={styles.row}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
        {footer && <div className={styles.footer}>{footer}</div>}
      </Card>
    </div>
  );
}
