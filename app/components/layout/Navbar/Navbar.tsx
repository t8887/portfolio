import { NavLink } from "react-router";
import { Container } from "~/components/layout/Container/Container";
import { Wordmark } from "~/components/ui/Wordmark/Wordmark";
import { useScrolledPast } from "~/hooks/use-scrolled-past";
import { cn } from "~/lib/cn";
import styles from "./Navbar.module.scss";

export interface NavbarProps {
  /** Name shown in the wordmark. */
  brand: string;
  brandLabel: string;
  links: { label: string; href: string }[];
  skipLabel: string;
}

/** Sticky top bar. Gains a hairline border once the page scrolls. */
export function Navbar({ brand, brandLabel, links, skipLabel }: NavbarProps) {
  const scrolled = useScrolledPast(8);

  return (
    <header className={styles.navbar} data-scrolled={scrolled}>
      <a className={styles.skip} href="#main">
        {skipLabel}
      </a>
      <Container className={styles.inner}>
        <NavLink to="/" viewTransition className={styles.brand} aria-label={brandLabel}>
          <Wordmark text={brand} />
        </NavLink>
        <nav aria-label="Primary">
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  end={link.href === "/"}
                  viewTransition
                  className={({ isActive }) => cn(styles.link, isActive && styles.active)}
                >
                  {link.label}
                  <span className={styles.underline} aria-hidden />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
