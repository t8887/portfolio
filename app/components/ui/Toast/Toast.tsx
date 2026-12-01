import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";
import styles from "./Toast.module.scss";

export interface ToastProps extends ComponentProps<"div"> {
  visible: boolean;
}

/** A small status message. The live region is always mounted so screen readers announce changes. */
export function Toast({ visible, className, children, ...rest }: ToastProps) {
  return (
    <div role="status" className={cn(styles.toast, className)} data-visible={visible} {...rest}>
      {visible && children}
    </div>
  );
}
