import type { Project } from "~/content/types";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectGrid.module.scss";

/** Alternating tilt gives the hand-placed card look. */
const TILTS = [-1.5, 0.75, -0.5, 1];

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className={styles.grid}>
      {projects.map((project, index) => (
        <li key={project.slug}>
          <ProjectCard project={project} tilt={TILTS[index % TILTS.length]} />
        </li>
      ))}
    </ul>
  );
}
