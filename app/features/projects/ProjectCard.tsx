import { Link } from "react-router";
import { Card } from "~/components/ui/Card/Card";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { StatusPill } from "~/components/ui/StatusPill/StatusPill";
import { Tag } from "~/components/ui/Tag/Tag";
import type { Project } from "~/content/types";
import styles from "./ProjectCard.module.scss";

const MAX_TAGS = 4;

export interface ProjectCardProps {
  project: Project;
  tilt?: number;
}

export function ProjectCard({ project, tilt = 0 }: ProjectCardProps) {
  const topMetric = project.metrics[0];
  const extraTags = project.stack.length - MAX_TAGS;

  return (
    <Link viewTransition to={`/projects/${project.slug}`} className={styles.link}>
      <Card tone={project.tone} tilt={tilt} interactive className={styles.card}>
        <MonoLabel>
          {project.kind === "client" ? "Client work" : "Personal build"} · {project.period}
        </MonoLabel>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>
        {topMetric && (
          <p className={styles.metric}>
            <strong>{topMetric.value}</strong> {topMetric.label}
          </p>
        )}
        {project.kind === "personal" && project.status && <StatusPill status={project.status} />}
        <ul className={styles.stack} aria-label="Tech stack">
          {project.stack.slice(0, MAX_TAGS).map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
          {extraTags > 0 && (
            <li>
              <Tag>+{extraTags}</Tag>
            </li>
          )}
        </ul>
      </Card>
    </Link>
  );
}
