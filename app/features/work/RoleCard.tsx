import { Card } from "~/components/ui/Card/Card";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import type { Role } from "~/content/types";
import { formatMonth } from "~/lib/format-period";
import styles from "./RoleCard.module.scss";

export interface RoleCardProps {
  role: Role;
  tilt?: number;
}

/** One employer: dates, company, title, short summary, location. */
export function RoleCard({ role, tilt = 0 }: RoleCardProps) {
  return (
    <Card tone={role.tone} tilt={tilt} className={styles.card}>
      <MonoLabel className={styles.meta}>
        {formatMonth(role.start)} – {formatMonth(role.end)}
      </MonoLabel>
      <h3 className={styles.company}>{role.company}</h3>
      <p className={styles.title}>{role.title}</p>
      <p className={styles.summary}>{role.summary}</p>
      <MonoLabel className={styles.meta}>{role.location}</MonoLabel>
    </Card>
  );
}
