import { useId, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "~/lib/cn";
import styles from "./Tooltip.module.scss";

export interface TooltipProps {
  /** Visible label of the focusable trigger. */
  children: ReactNode;
  /** Popover content. May contain links: it stays open while hovered or focused. */
  content: ReactNode;
  className?: string;
}

/** A hover/focus popover. CSS-only reveal; Esc closes it for keyboard users. */
export function Tooltip({ children, content, className }: TooltipProps) {
  const id = useId();

  const onKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === "Escape" && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- Esc bubbles up from the focusable trigger and links inside
    <span className={cn(styles.root, className)} onKeyDown={onKeyDown}>
      <button type="button" className={styles.trigger} aria-describedby={id}>
        {children}
      </button>
      <span id={id} className={styles.panel}>
        {content}
      </span>
    </span>
  );
}
