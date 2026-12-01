import type { ComponentProps } from "react";
import { Container } from "~/components/layout/Container/Container";
import { cn } from "~/lib/cn";
import styles from "./Section.module.scss";

export interface SectionProps extends ComponentProps<"section"> {
  /** Anchor id used by the nav and side dots, e.g. "impact". */
  id: string;
}

/** A full-width page section with standard vertical spacing and a centered container. */
export function Section({ id, className, children, ...rest }: SectionProps) {
  return (
    <section id={id} className={cn(styles.section, className)} {...rest}>
      <Container>{children}</Container>
    </section>
  );
}
