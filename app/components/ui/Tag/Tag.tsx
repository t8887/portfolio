import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";
import styles from "./Tag.module.scss";

/** A small chip for a technology or topic, e.g. "Node.js". */
export function Tag({ className, ...rest }: ComponentProps<"span">) {
  return <span className={cn(styles.tag, className)} {...rest} />;
}
