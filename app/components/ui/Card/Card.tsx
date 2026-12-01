import type { ComponentProps, CSSProperties } from "react";
import { cn } from "~/lib/cn";
import styles from "./Card.module.scss";

export type CardTone = "olive" | "charcoal" | "lime";

export interface CardProps extends ComponentProps<"article"> {
  tone?: CardTone;
  /** Slight rotation in degrees, e.g. -1.5. Straightens on hover when interactive. */
  tilt?: number;
  /** Lift + straighten on hover. Use when the whole card is a link. */
  interactive?: boolean;
}

export function Card({
  tone = "charcoal",
  tilt = 0,
  interactive = false,
  className,
  style,
  ...rest
}: CardProps) {
  const tiltStyle = { "--card-tilt": `${tilt}deg`, ...style } as CSSProperties;

  return (
    <article
      className={cn(styles.card, className)}
      data-tone={tone}
      data-interactive={interactive}
      style={tiltStyle}
      {...rest}
    />
  );
}
