import { ArrowDown, ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Container } from "~/components/layout/Container/Container";
import { InteractiveDotGrid } from "~/components/ui/InteractiveDotGrid/InteractiveDotGrid";
import { Reveal } from "~/components/motion/Reveal/Reveal";
import { ButtonLink } from "~/components/ui/Button/ButtonLink";
import { ResumeButton } from "~/components/ui/ResumeButton/ResumeButton";
import { SocialLinks, type SocialLinkItem } from "~/components/ui/SocialLinks/SocialLinks";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import styles from "./Hero.module.scss";

export interface HeroProps {
  availability: string;
  /** id on the badge: the navbar watches it to decide when to show its own "Open to work" pill. */
  badgeId: string;
  headline: string;
  roleLine: string;
  credibility: string;
  story: string;
  resume: { href: string; label: string; ariaLabel: string };
  talkLabel: string;
  socials: SocialLinkItem[];
  scrollPrompt: string;
  email: string;
  location: string;
  /** Right-hand slot. Leave undefined to keep the dot grid showing through. */
  aside?: ReactNode;
}

/** Top of the home page. All text arrives as props from the route. */
export function Hero({
  availability,
  badgeId,
  headline,
  roleLine,
  credibility,
  story,
  resume,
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
              <p id={badgeId} className={styles.badge}>
                {availability}
              </p>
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
                <ResumeButton href={resume.href} label={resume.label} ariaLabel={resume.ariaLabel} />
                <ButtonLink href="/#contact" variant="ghost" icon={<ArrowRight size={16} aria-hidden />}>
                  {talkLabel}
                </ButtonLink>
              </div>
              <SocialLinks items={socials} />
            </Reveal>
          </div>
          {aside && (
            <Reveal trigger="load" delay={300} className={styles.aside}>
              {aside}
            </Reveal>
          )}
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
