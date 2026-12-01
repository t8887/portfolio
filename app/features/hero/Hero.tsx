import { ArrowDown, ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Container } from "~/components/layout/Container/Container";
import { InteractiveDotGrid } from "~/components/ui/InteractiveDotGrid/InteractiveDotGrid";
import { Reveal } from "~/components/motion/Reveal/Reveal";
import { ButtonLink } from "~/components/ui/Button/ButtonLink";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import type { Link } from "~/content/types";
import styles from "./Hero.module.scss";

export interface HeroProps {
  availability: string;
  headline: string;
  roleLine: string;
  credibility: string;
  story: string;
  resumeHref: string;
  resumeLabel: string;
  talkLabel: string;
  socials: Link[];
  scrollPrompt: string;
  email: string;
  location: string;
  /** Right-hand slot. Leave undefined to keep the dot grid showing through. */
  aside?: ReactNode;
}

/** Top of the home page. All text arrives as props from the route. */
export function Hero({
  availability,
  headline,
  roleLine,
  credibility,
  story,
  resumeHref,
  resumeLabel,
  talkLabel,
  socials,
  scrollPrompt,
  email,
  location,
  aside,
}: HeroProps) {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <InteractiveDotGrid />
      <Container>
        <div className={styles.layout} data-aside={Boolean(aside)}>
          <div className={styles.content}>
            <Reveal trigger="load">
              <MonoLabel className={styles.badge}>{availability}</MonoLabel>
            </Reveal>
            <h1 id="hero-title" className={styles.headline}>
              {headline.split(" ").map((word, index) => (
                <span key={index}>
                  <span className={styles.word} style={{ "--i": index } as CSSProperties}>
                    {word}
                  </span>{" "}
                </span>
              ))}
            </h1>
            <Reveal trigger="load" delay={500} className={styles.details}>
              <p className={styles.role}>{roleLine}</p>
              <MonoLabel>{credibility}</MonoLabel>
              <p className={styles.story}>{story}</p>
              <div className={styles.actions}>
                <ButtonLink href={resumeHref} icon={<ArrowDown size={16} aria-hidden />}>
                  {resumeLabel}
                </ButtonLink>
                <ButtonLink href="/#contact" variant="ghost" icon={<ArrowRight size={16} aria-hidden />}>
                  {talkLabel}
                </ButtonLink>
              </div>
              <ul className={styles.socials}>
                {socials.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          {aside && <div className={styles.aside}>{aside}</div>}
        </div>
        <Reveal trigger="load" delay={700} className={styles.strip}>
          <a className={styles.prompt} href="#impact">
            {scrollPrompt}
            <ArrowDown size={14} aria-hidden />
          </a>
          <MonoLabel>
            {email} · {location}
          </MonoLabel>
        </Reveal>
      </Container>
    </section>
  );
}
