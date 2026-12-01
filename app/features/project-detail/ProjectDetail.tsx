import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router";
import { Section } from "~/components/layout/Section/Section";
import { ButtonLink } from "~/components/ui/Button/ButtonLink";
import { Pager, type PagerLink } from "~/components/ui/Pager/Pager";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { Tag } from "~/components/ui/Tag/Tag";
import type { Project, ProjectDetailCopy } from "~/content/types";
import styles from "./ProjectDetail.module.scss";

export interface ProjectDetailProps {
  copy: ProjectDetailCopy;
  project: Project;
  /** Pre-rendered markdown body. */
  html: string | null;
  previous: PagerLink | null;
  next: PagerLink | null;
  /** Where the closing call-to-action points, e.g. "/#contact". */
  contactHref: string;
}

/** A case-study page: breadcrumb, header, meta grid, metric tiles, body, links, pager and CTA. */
export function ProjectDetail({ copy, project, html, previous, next, contactHref }: ProjectDetailProps) {
  const client = project.client ?? project.clientDisplay;
  const meta = [
    { label: copy.meta.role, value: project.role },
    client ? { label: copy.meta.client, value: client } : null,
    { label: copy.meta.period, value: project.period },
  ].filter((item) => item !== null);

  return (
    <Section id="project" aria-labelledby="project-title">
      <nav aria-label={copy.breadcrumbLabel} className={styles.breadcrumb}>
        <ol>
          <li>
            <Link viewTransition to="/projects">
              {copy.breadcrumbRoot}
            </Link>
          </li>
          <li aria-current="page">{project.title}</li>
        </ol>
      </nav>

      <header className={styles.header}>
        <MonoLabel>
          {copy.kinds[project.kind]} · {project.period}
        </MonoLabel>
        <h1 id="project-title" className={styles.title}>
          {project.title}
        </h1>
        <p className={styles.summary}>{project.summary}</p>
      </header>

      <dl className={styles.meta}>
        {meta.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
        <div className={styles.stack}>
          <dt>{copy.meta.stack}</dt>
          <dd>
            <ul>
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Tag>{tech}</Tag>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      {project.metrics.length > 0 && (
        <ul className={styles.metrics}>
          {project.metrics.map((metric) => (
            <li key={metric.label} className={styles.tile}>
              <span className={styles.value}>{metric.value}</span>
              <MonoLabel>{metric.label}</MonoLabel>
            </li>
          ))}
        </ul>
      )}

      {html && <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />}

      {(project.links?.github || project.links?.live) && (
        <div className={styles.links}>
          {project.links.github && (
            <ButtonLink
              href={project.links.github}
              variant="ghost"
              icon={<ExternalLink size={16} aria-hidden />}
            >
              {copy.links.github}
            </ButtonLink>
          )}
          {project.links.live && (
            <ButtonLink
              href={project.links.live}
              variant="ghost"
              icon={<ExternalLink size={16} aria-hidden />}
            >
              {copy.links.live}
            </ButtonLink>
          )}
        </div>
      )}

      <Pager previous={previous} next={next} previousLabel={copy.previous} nextLabel={copy.next} />

      <aside className={styles.cta}>
        <p>{copy.cta.text}</p>
        <ButtonLink href={contactHref} icon={<ArrowRight size={16} aria-hidden />}>
          {copy.cta.label}
        </ButtonLink>
      </aside>
    </Section>
  );
}
