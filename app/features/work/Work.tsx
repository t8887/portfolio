import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Reveal } from "~/components/motion/Reveal/Reveal";
import { Section } from "~/components/layout/Section/Section";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import type { Education, Project, Role, WorkSection } from "~/content/types";
import { ProjectGrid } from "~/features/projects/ProjectGrid";
import { RoleCard } from "./RoleCard";
import styles from "./Work.module.scss";

export interface WorkProps {
  section: WorkSection;
  roles: Role[];
  education: Education;
  /** slug → display name, for the links on each role card. */
  projectNames: Record<string, string>;
  /** Already filtered to the featured projects. */
  projects: Project[];
  resumeHref: string;
}

const TILTS = [-1.5, 0.75, -0.5];

/** "02 The work": roles as tilted cards, then featured builds. */
export function Work({ section, roles, education, projectNames, projects, resumeHref }: WorkProps) {
  return (
    <Section id="work" aria-labelledby="work-title">
      <SectionHeading
        id="work-title"
        number={section.number}
        title={section.title}
        subtitle={section.subtitle}
      />

      <h3 className={styles.label}>{section.rolesLabel}</h3>
      <ul className={styles.roles} data-count={roles.length}>
        {roles.map((role, index) => (
          <li key={role.company}>
            <Reveal index={index % 3} className={styles.fill}>
              <RoleCard role={role} projectNames={projectNames} tilt={TILTS[index % TILTS.length]} />
            </Reveal>
          </li>
        ))}
      </ul>
      <a className={styles.link} href={resumeHref} target="_blank" rel="noopener noreferrer">
        {section.historyLabel}
        <ArrowUpRight size={16} aria-hidden />
      </a>

      <h3 className={styles.label}>{section.educationLabel}</h3>
      <a className={styles.education} href="#learning">
        {education.degree} · {education.institution}, {education.location} · {education.period}
        <ArrowDown size={16} aria-hidden />
      </a>

      <h3 className={styles.label}>{section.buildsLabel}</h3>
      <ProjectGrid projects={projects} />
      <Link viewTransition className={styles.link} to="/projects">
        {section.allProjectsLabel}
        <ArrowRight size={16} aria-hidden />
      </Link>
    </Section>
  );
}
