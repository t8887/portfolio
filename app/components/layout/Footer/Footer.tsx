import { Link } from "react-router";
import { Container } from "~/components/layout/Container/Container";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { Wordmark } from "~/components/ui/Wordmark/Wordmark";
import { isInternalHref } from "~/lib/links";
import styles from "./Footer.module.scss";

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterProps {
  brand: string;
  tagline?: string;
  columns: FooterColumn[];
  copyright: string;
  updated: string;
}

/** Site footer: mark, optional tagline, link columns, copyright and build date. */
export function Footer({ brand, tagline, columns, copyright, updated }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.about}>
            <Wordmark text={brand} />
            {tagline && <p className={styles.tagline}>{tagline}</p>}
          </div>
          <nav aria-label="Footer" className={styles.columns}>
            {columns.map((column) => (
              <div key={column.title}>
                <MonoLabel>{column.title}</MonoLabel>
                <ul className={styles.list}>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      {isInternalHref(link.href) ? (
                        <Link viewTransition={!link.href.includes("#")} to={link.href}>
                          {link.label}
                        </Link>
                      ) : (
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.bottom}>
          <MonoLabel>{copyright}</MonoLabel>
          <MonoLabel>{updated}</MonoLabel>
        </div>
      </Container>
    </footer>
  );
}
