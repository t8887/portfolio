import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "~/lib/cn";
import { isInternalHref } from "~/lib/links";
import type { ButtonSize, ButtonVariant } from "./Button";
import styles from "./Button.module.scss";

export interface ButtonLinkProps extends Omit<ComponentProps<"a">, "href"> {
  /** Internal paths ("/projects") use client-side routing; anything else opens as a normal link. */
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
}

/** Navigation that looks like a button. Same styles as <Button>. */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  icon,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const isInternal = isInternalHref(href);
  const shared = {
    className: cn(styles.button, className),
    "data-variant": variant,
    "data-size": size,
    ...rest,
  };
  const content = (
    <>
      {children}
      {icon && <span className={styles.icon}>{icon}</span>}
    </>
  );

  return isInternal ? (
    <Link viewTransition={!href.includes("#")} to={href} {...shared}>
      {content}
    </Link>
  ) : (
    // A download stays on this page; anything else external opens in a new tab.
    <a
      href={href}
      {...(rest.download === undefined && { target: "_blank", rel: "noopener noreferrer" })}
      {...shared}
    >
      {content}
    </a>
  );
}
