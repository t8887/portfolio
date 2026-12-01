import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "~/components/layout/Container/Container";
import { Reveal } from "~/components/motion/Reveal/Reveal";
import { ButtonLink } from "~/components/ui/Button/ButtonLink";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import styles from "./Hero.module.scss";

export interface HeroProps {
  availability: string;
  headline: string;
  roleLine: string;
  credibility: string;
  story: string;
  resumeHref: string;
}

/** Top of the home page. All text arrives as props from the route. */
export function Hero({ availability, headline, roleLine, credibility, story, resumeHref }: HeroProps) {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <Container>
        <Reveal trigger="load" className={styles.content}>
          <MonoLabel className={styles.badge}>{availability}</MonoLabel>
          <h1 id="hero-title" className={styles.headline}>
            {headline}
          </h1>
          <p className={styles.role}>{roleLine}</p>
          <MonoLabel className={styles.credibility}>{credibility}</MonoLabel>
          <p className={styles.story}>{story}</p>
          <div className={styles.actions}>
            <ButtonLink href={resumeHref} icon={<ArrowDown size={16} aria-hidden />}>
              Download résumé
            </ButtonLink>
            <ButtonLink href="/#contact" variant="ghost" icon={<ArrowRight size={16} aria-hidden />}>
              Let&apos;s talk
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
