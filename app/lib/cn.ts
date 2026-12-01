import { clsx, type ClassValue } from "clsx";

/** Join class names conditionally: cn(styles.card, isActive && styles.active, className) */
export function cn(...classes: ClassValue[]): string {
  return clsx(classes);
}
