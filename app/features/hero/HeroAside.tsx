import type { ReactNode } from "react";
import { Card } from "~/components/ui/Card/Card";

/**
 * Right-hand hero card. Parked: the route only renders it when `features.heroCard` is true
 * (waiting on the AI projects). Pass whatever the card should show as children.
 */
export function HeroAside({ children }: { children: ReactNode }) {
  return <Card tone="charcoal">{children}</Card>;
}
