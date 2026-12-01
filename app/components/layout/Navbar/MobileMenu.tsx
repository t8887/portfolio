import type { ReactNode } from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/Container/Container";
import { ResumeButton } from "~/components/ui/ResumeButton/ResumeButton";
import { SocialLinks } from "~/components/ui/SocialLinks/SocialLinks";
import { NavIcon } from "./NavIcon";
import styles from "./MobileMenu.module.scss";
import type { NavbarProps } from "./Navbar";

export interface MobileMenuProps extends Pick<NavbarProps, "links" | "work" | "resume" | "socials"> {
  id: string;
  /** The full status text, e.g. "Open to work · Full-time · Immediate joiner". */
  availability: string;
  /** The search slot, same as in the bar. */
  search?: ReactNode;
  /** Closes the sheet (called when a link is chosen). */
  onNavigate: () => void;
}

/** The below-md menu: a full-width sheet with the same items as the bar. */
export function MobileMenu({
  id,
  links,
  work,
  resume,
  availability,
  socials,
  search,
  onNavigate,
}: MobileMenuProps) {
  return (
    <div id={id} className={styles.sheet}>
      <Container>
        <nav aria-label="Menu" className={styles.nav}>
          <p className={styles.heading}>{work.label}</p>
          <ul className={styles.list}>
            {work.items.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className={styles.item} onClick={onNavigate}>
                  <NavIcon name={item.icon} className={styles.tile} />
                  <span className={styles.text}>
                    <span className={styles.title}>{item.label}</span>
                    <span className={styles.description}>{item.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className={styles.list}>
            {links.map((link) => (
              <li key={link.href}>
                <Link viewTransition to={link.href} className={styles.page} onClick={onNavigate}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.footer}>
          <span className={styles.availability}>
            <span className={styles.dot} aria-hidden />
            {availability}
          </span>
          {search}
          <SocialLinks items={socials} />
          <ResumeButton href={resume.href} label={resume.label} ariaLabel={resume.ariaLabel} />
        </div>
      </Container>
    </div>
  );
}
