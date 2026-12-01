import { Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "~/components/motion/Reveal/Reveal";
import { Section } from "~/components/layout/Section/Section";
import { Button } from "~/components/ui/Button/Button";
import { ButtonLink } from "~/components/ui/Button/ButtonLink";
import { Card } from "~/components/ui/Card/Card";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import { Toast } from "~/components/ui/Toast/Toast";
import type { ContactSection, Link } from "~/content/types";
import styles from "./Contact.module.scss";

export interface ContactProps {
  section: ContactSection;
  email: string;
  /** LinkedIn, GitHub, résumé… */
  links: Link[];
  /** Cal.com link. The "Book a call" card only renders when this is set. */
  bookingHref?: string;
}

const TOAST_MS = 2000;

/** "05 Let's talk": email with a copy button, other links, optional booking card. No form. */
export function Contact({ section, email, links, bookingHref }: ContactProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), TOAST_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked: the email is still a mailto link, so nothing is lost.
    }
  };

  return (
    <Section id="contact" aria-labelledby="contact-title">
      <SectionHeading
        id="contact-title"
        number={section.number}
        title={section.title}
        subtitle={section.line}
      />

      <div className={styles.body} data-booking={Boolean(bookingHref)}>
        <Reveal className={styles.main}>
          <div className={styles.email}>
            <a className={styles.address} href={`mailto:${email}`}>
              {email}
            </a>
            <Button variant="ghost" size="sm" icon={<Copy size={16} aria-hidden />} onClick={copy}>
              {section.copyLabel}
            </Button>
          </div>
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {bookingHref && (
          <Reveal index={1}>
            <Card tone="olive" className={styles.booking}>
              <h3 className={styles.bookingTitle}>{section.booking.title}</h3>
              <ButtonLink href={bookingHref} variant="ghost">
                {section.booking.cta}
              </ButtonLink>
            </Card>
          </Reveal>
        )}
      </div>

      <Toast visible={copied}>{section.copiedLabel}</Toast>
    </Section>
  );
}
