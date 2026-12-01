import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";
import styles from "./Container.module.scss";

/** Centers content at the site's max width with side padding. */
export function Container({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn(styles.container, className)} {...rest} />;
}
