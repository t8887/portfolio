import { Eye, Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router";
import { Container } from "~/components/layout/Container/Container";
import { ResumeButton } from "~/components/ui/ResumeButton/ResumeButton";
import type { SocialLinkItem } from "~/components/ui/SocialLinks/SocialLinks";
import { Wordmark } from "~/components/ui/Wordmark/Wordmark";
import { useHideOnScroll } from "~/hooks/use-hide-on-scroll";
import { useInView } from "~/hooks/use-in-view";
import { useScrolledPast } from "~/hooks/use-scrolled-past";
import { useSlidingIndicator } from "~/hooks/use-sliding-indicator";
import { MobileMenu } from "./MobileMenu";
import styles from "./Navbar.module.scss";
import { OpenToWork } from "./OpenToWork";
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
  /** The lime Resume button. */
  resume: { href: string; label: string; ariaLabel: string };
  /** The "Open to work" pill beside the wordmark. */
  status: {
    label: string;
    detail: string;
    ariaLabel: string;
    sectionId: string;
    /** The hero badge's id: the pill stays hidden on the home page while that badge is on screen. */
    heroBadgeId: string;
  };
  menu: { open: string; close: string };
  /** LinkedIn, GitHub, email: shown in the mobile menu. */
  socials: SocialLinkItem[];
  /**
   * Slot for the search button (filled by the command palette), shown before the divider and in the mobile menu.
   * Contract: wrap the button's text in an element with `data-search-label`; the bar hides those below lg, so the
   * button is icon-only between md and lg.
   */
  search?: ReactNode;
}

/** The 65px bar is hidden behind it, so the hero badge counts as "gone" once it slides under the bar. */
const BAR_OVERLAP = "-65px 0px 0px 0px";

/**
 * Sticky top bar. LEFT: wordmark + "Open to work". RIGHT: Work · Projects · Notes · search · divider · Resume.
 * Hides while scrolling down and returns on scroll up; below md the right side is an eye button + a menu sheet.
 */
export function Navbar({
  brand,
  brandLabel,
  skipLabel,
  links,
  work,
  resume,
  status,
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
  const onHome = pathname === "/";

  // On the home page the pill waits until the hero's own availability badge has scrolled away.
  const badgeInView = useInView(onHome ? status.heroBadgeId : null, BAR_OVERLAP);
  const statusHidden = onHome && badgeInView !== false;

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
        <div className={styles.left}>
          <NavLink to="/" viewTransition className={styles.brand} aria-label={brandLabel}>
            <Wordmark text={brand} />
          </NavLink>
          <OpenToWork
            label={status.label}
            detail={status.detail}
            ariaLabel={status.ariaLabel}
            sectionId={status.sectionId}
            onHome={onHome}
            hidden={statusHidden}
          />
        </div>

        <div className={styles.right}>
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

          {search && <span className={styles.search}>{search}</span>}
          <span className={styles.divider} aria-hidden />

          <span className={styles.resume}>
            <ResumeButton href={resume.href} label={resume.label} ariaLabel={resume.ariaLabel} size="sm" />
          </span>
          {/* Below md the Resume button is just the eye icon. */}
          <a
            className={styles.resumeIcon}
            href={resume.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={resume.ariaLabel}
          >
            <Eye size={20} aria-hidden />
          </a>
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
          availability={`${status.label} · ${status.detail}`}
          socials={socials}
          search={search}
          onNavigate={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}
