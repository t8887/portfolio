import { ArrowRight, Home } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "~/components/layout/Container/Container";
import { ButtonLink } from "~/components/ui/Button/ButtonLink";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import styles from "./NotFound.module.scss";

export interface NotFoundProps {
  /** Full document title, e.g. "Not found · Onkar Sawant". */
  documentTitle: string;
  heading: string;
  code: string;
  home: { href: string; label: string };
  projects: { href: string; label: string };
  /** Extra detail, e.g. a stack trace in development. */
  children?: ReactNode;
}

/** The 404 and error page: serif heading, mono code line, Home and Projects buttons. */
export function NotFound({ documentTitle, heading, code, home, projects, children }: NotFoundProps) {
  return (
    <section className={styles.page} aria-labelledby="not-found-title">
      <title>{documentTitle}</title>
      <Container>
        <div className={styles.body}>
          <MonoLabel>{code}</MonoLabel>
          <h1 id="not-found-title" className={styles.heading}>
            {heading}
          </h1>
          <div className={styles.actions}>
            <ButtonLink href={home.href} icon={<Home size={16} aria-hidden />}>
              {home.label}
            </ButtonLink>
            <ButtonLink href={projects.href} variant="ghost" icon={<ArrowRight size={16} aria-hidden />}>
              {projects.label}
            </ButtonLink>
          </div>
          {children}
        </div>
      </Container>
    </section>
  );
}
