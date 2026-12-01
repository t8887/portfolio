import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";
import styles from "./MonoLabel.module.scss";

/** Small uppercase monospace text for dates, eyebrows and metadata. */
export function MonoLabel({ className, ...rest }: ComponentProps<"span">) {
  return <span className={cn(styles.label, className)} {...rest} />;
}
