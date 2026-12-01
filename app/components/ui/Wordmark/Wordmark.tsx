import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";
import styles from "./Wordmark.module.scss";

export interface WordmarkProps extends ComponentProps<"span"> {
  /** The name shown before the cursor, e.g. "Onkar". */
  text: string;
}

/** The site mark: a serif name followed by a blinking block cursor. */
export function Wordmark({ text, className, ...rest }: WordmarkProps) {
  return (
    <span className={cn(styles.wordmark, className)} {...rest}>
      {text}
      <span className={styles.cursor} aria-hidden>
        ▍
      </span>
    </span>
  );
}
