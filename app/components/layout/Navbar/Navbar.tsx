import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router";
import { Container } from "~/components/layout/Container/Container";
import { ResumeButton } from "~/components/ui/ResumeButton/ResumeButton";
import type { SocialLinkItem } from "~/components/ui/SocialLinks/SocialLinks";
import { Wordmark } from "~/components/ui/Wordmark/Wordmark";
import { useHideOnScroll } from "~/hooks/use-hide-on-scroll";
import { useScrolledPast } from "~/hooks/use-scrolled-past";
import { useSlidingIndicator } from "~/hooks/use-sliding-indicator";
import { MobileMenu } from "./MobileMenu";
import styles from "./Navbar.module.scss";
import { WorkMenu, type WorkMenuItem } from "./WorkMenu";

export interface NavbarProps {
  /** Name shown in the wordmark. */
  brand: string;
  brandLabel: string;
  skipLabel: string;
  /** Plain page links (Projects, Notes…). */
  links: { label: string; href: string }[];
  /** The "Work" dropdown: the home-page sections. */
  work: { label: string; items: WorkMenuItem[] };
  /** The lime résumé pill. */
  resume: { href: string; label: string; ariaLabel: string };
  /** Text beside the pulsing dot, e.g. "Open to work". */
  availability: string;
  menu: { open: string; close: string };
  /** LinkedIn, GitHub, email: shown in the mobile menu. */
  socials: SocialLinkItem[];
  /** Slot for the search button (filled by the command palette). Shown in the bar and in the mobile menu. */
  search?: ReactNode;
}

/** Sticky top bar. Hides while scrolling down, returns on scroll up, and is a sheet below md. */
export function Navbar({
  brand,
  brandLabel,
  skipLabel,
  links,
  work,
  resume,
  availability,
  menu,
  socials,
  search,
}: NavbarProps) {
  const scrolled = useScrolledPast(8);
  const scrollingDown = useHideOnScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuId = useId();
  const { pathname } = useLocation();

  useSlidingIndicator(navRef, pathname);

  // While the mobile menu is open: lock page scroll, and let Esc and a wider window close it.
  useEffect(() => {
    if (!menuOpen) return;
    const html = document.documentElement;
    html.dataset.menuOpen = "true";

    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    const wide = window.matchMedia("(min-width: 48rem)");
    const onWide = () => wide.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onWide);

    return () => {
      delete html.dataset.menuOpen;
      window.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  // Always visible at the top, and while either menu is open.
  const hidden = scrollingDown && !menuOpen && !workOpen;

  return (
    <header className={styles.navbar} data-scrolled={scrolled} data-hidden={hidden}>
      <a className={styles.skip} href="#main">
        {skipLabel}
      </a>
      <Container className={styles.inner}>
        <NavLink to="/" viewTransition className={styles.brand} aria-label={brandLabel}>
          <Wordmark text={brand} />
        </NavLink>

        <nav aria-label="Primary" ref={navRef} className={styles.nav}>
          <ul className={styles.links}>
            <li>
              <WorkMenu label={work.label} items={work.items} open={workOpen} onOpenChange={setWorkOpen} />
            </li>
            {links.map((link) => (
              <li key={link.href}>
                <NavLink to={link.href} viewTransition className={styles.link}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <span className={styles.indicator} aria-hidden />
        </nav>

        <div className={styles.actions}>
          <span className={styles.availability}>
            <span className={styles.dot} aria-hidden />
            <span className={styles.availabilityText}>{availability}</span>
          </span>
          {search && <span className={styles.search}>{search}</span>}
          <span className={styles.resume}>
            <ResumeButton href={resume.href} label={resume.label} ariaLabel={resume.ariaLabel} size="sm" />
          </span>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? menuId : undefined}
            aria-label={menuOpen ? menu.close : menu.open}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <MobileMenu
          id={menuId}
          links={links}
          work={work}
          resume={resume}
          availability={availability}
          socials={socials}
          search={search}
          onNavigate={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}
