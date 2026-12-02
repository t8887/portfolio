import { ArrowUpRight } from "lucide-react";
import { Card } from "~/components/ui/Card/Card";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import type { Certification } from "~/content/types";
import styles from "./CertificationGroups.module.scss";

export interface CertificationGroupsProps {
  items: Certification[];
  /** Link text, e.g. "Verify". */
  verifyLabel: string;
}

/** Certificates grouped by issuer. Each row: name, issuer and a "Verify ↗" link that opens a new tab. */
export function CertificationGroups({ items, verifyLabel }: CertificationGroupsProps) {
  const groups = new Map<string, Certification[]>();
  for (const item of items) groups.set(item.issuer, [...(groups.get(item.issuer) ?? []), item]);

  return (
    <div className={styles.groups}>
      {[...groups].map(([issuer, certs]) => (
        <Card key={issuer} tone="charcoal" className={styles.group}>
          <MonoLabel>{issuer}</MonoLabel>
          <ul className={styles.list}>
            {certs.map((cert) => (
              <li key={cert.href} className={styles.row}>
                <span className={styles.name}>
                  {cert.name}
                  <span className={styles.issuer}> · {cert.issuer}</span>
                </span>
                <a
                  className={styles.verify}
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${verifyLabel} ${cert.name} certificate`}
                >
                  {verifyLabel}
                  <ArrowUpRight size={14} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}
