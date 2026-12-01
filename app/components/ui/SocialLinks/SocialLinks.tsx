import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { cn } from "~/lib/cn";
import styles from "./SocialLinks.module.scss";

export type SocialKind = "linkedin" | "github" | "email";

export interface SocialLinkItem {
  kind: SocialKind;
  /** Accessible name, and the visible text in the "labeled" variant. */
  label: string;
  href: string;
}

export interface SocialLinksProps {
  items: SocialLinkItem[];
  /** "icon": round icon buttons. "labeled": icon + text links. */
  variant?: "icon" | "labeled";
  className?: string;
}

const ICONS = { linkedin: FaLinkedinIn, github: FaGithub, email: Mail };

/** LinkedIn, GitHub and email links. Icons are decorative; every link has an accessible name. */
export function SocialLinks({ items, variant = "icon", className }: SocialLinksProps) {
  return (
    <ul className={cn(styles.list, className)} data-variant={variant}>
      {items.map((item) => {
        const Icon = ICONS[item.kind];
        const external = item.kind !== "email";

        return (
          <li key={item.kind}>
            <a
              className={styles.link}
              href={item.href}
              aria-label={variant === "icon" ? item.label : undefined}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <Icon size={variant === "icon" ? 18 : 16} aria-hidden />
              {variant === "labeled" && <span className={styles.text}>{item.label}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
