import type { ComponentProps, CSSProperties } from "react";
import { cn } from "~/lib/cn";
import styles from "./Reveal.module.scss";

export interface RevealProps extends ComponentProps<"div"> {
  /** "scroll" animates as it enters the viewport; "load" plays once on page load. */
  trigger?: "scroll" | "load";
  /** Delay in ms (load trigger only), for simple staggering. */
  delay?: number;
}

/** Fade + rise entrance. Pure CSS: no animation library, respects reduced motion. */
export function Reveal({ trigger = "scroll", delay = 0, className, style, ...rest }: RevealProps) {
  const delayStyle = { "--reveal-delay": `${delay}ms`, ...style } as CSSProperties;

  return (
    <div
      className={cn(trigger === "scroll" ? styles.reveal : styles.onLoad, className)}
      style={delayStyle}
      {...rest}
    />
  );
}
