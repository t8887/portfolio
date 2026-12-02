import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Card } from "~/components/ui/Card/Card";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import type { Role } from "~/content/types";
import { formatMonth } from "~/lib/format-period";
import styles from "./RoleCard.module.scss";

export interface RoleCardProps {
  role: Role;
  /** slug → display name for the project links. */
  projectNames: Record<string, string>;
  tilt?: number;
}

/** One employer: dates, company (a link), title, short summary, project links, location. */
export function RoleCard({ role, projectNames, tilt = 0 }: RoleCardProps) {
  const projects = role.projects.filter((slug) => projectNames[slug]);

  return (
    <Card tone={role.tone} tilt={tilt} className={styles.card}>
      <MonoLabel className={styles.meta}>
        {formatMonth(role.start)} – {formatMonth(role.end)}
      </MonoLabel>
      <h3 className={styles.company}>
        <a
          href={role.companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles["company-link"]}
        >
          {role.company}
          <ArrowUpRight size={18} aria-hidden />
          <span className={styles.hidden}>(opens in a new tab)</span>
        </a>
      </h3>
      <p className={styles.title}>{role.title}</p>
      <p className={styles.summary}>{role.summary}</p>
      {projects.length > 0 && (
        <ul className={styles.projects}>
          {projects.map((slug) => (
            <li key={slug}>
              <Link viewTransition to={`/projects/${slug}`} className={styles["project-link"]}>
                {projectNames[slug]}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <MonoLabel className={styles.meta}>{role.location}</MonoLabel>
    </Card>
  );
}
