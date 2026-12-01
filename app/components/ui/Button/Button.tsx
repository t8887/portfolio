import type { ComponentProps, ReactNode } from "react";
import { cn } from "~/lib/cn";
import styles from "./Button.module.scss";

export type ButtonVariant = "primary" | "ghost";
export type ButtonSize = "md" | "sm";

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon shown after the label; nudges right on hover. */
  icon?: ReactNode;
}

/** An action (submit, copy, open). For navigation use <ButtonLink>. */
export function Button({
  variant = "primary",
  size = "md",
  icon,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(styles.button, className)}
      data-variant={variant}
      data-size={size}
      {...rest}
    >
      {children}
      {icon && <span className={styles.icon}>{icon}</span>}
    </button>
  );
}
