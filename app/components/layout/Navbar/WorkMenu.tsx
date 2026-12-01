import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { NavIcon, type NavIconName } from "./NavIcon";
import styles from "./WorkMenu.module.scss";

export interface WorkMenuItem {
  href: string;
  label: string;
  description: string;
  icon: NavIconName;
}

export interface WorkMenuProps {
  label: string;
  items: WorkMenuItem[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** "Work" dropdown: a disclosure button that lists the home-page sections. Esc closes; arrow keys move between items. */
export function WorkMenu({ label, items, open, onOpenChange }: WorkMenuProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const links = () => Array.from(rootRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);

  // Click outside closes.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) onOpenChange(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, onOpenChange]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      onOpenChange(false);
      triggerRef.current?.focus();
      return;
    }

    const focusables = links();
    const index = focusables.indexOf(document.activeElement as HTMLAnchorElement);
    const move = (to: number) => {
      event.preventDefault();
      focusables[(to + focusables.length) % focusables.length]?.focus();
    };

    if (event.key === "ArrowDown") {
      if (!open) {
        event.preventDefault();
        onOpenChange(true);
        // The list mounts on the next render; focus its first link then.
        requestAnimationFrame(() => links()[0]?.focus());
      } else move(index + 1);
    } else if (event.key === "ArrowUp" && open) move(index - 1);
    else if (event.key === "Home" && open && index >= 0) move(0);
    else if (event.key === "End" && open && index >= 0) move(-1);
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- keys bubble up from the trigger and links inside
    <div
      ref={rootRef}
      className={styles.root}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) onOpenChange(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => onOpenChange(!open)}
      >
        {label}
        <ChevronDown size={14} aria-hidden className={styles.chevron} />
      </button>

      {open && (
        <ul id={panelId} className={styles.panel}>
          {items.map((item) => (
            <li key={item.href}>
              <Link to={item.href} className={styles.item} onClick={() => onOpenChange(false)}>
                <NavIcon name={item.icon} className={styles.tile} />
                <span className={styles.text}>
                  <span className={styles.title}>{item.label}</span>
                  <span className={styles.description}>{item.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
