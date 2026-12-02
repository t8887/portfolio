import { Briefcase, GraduationCap, Heart, Layers, Mail, Wrench } from "lucide-react";

/** Icons a nav item may use. Content refers to them by name, so it never imports React. */
export type NavIconName = "layers" | "briefcase" | "heart" | "wrench" | "graduation" | "mail";

const ICONS = {
  layers: Layers,
  briefcase: Briefcase,
  heart: Heart,
  wrench: Wrench,
  graduation: GraduationCap,
  mail: Mail,
};

/** A small rounded tile holding a nav icon. */
export function NavIcon({ name, className }: { name: NavIconName; className?: string }) {
  const Icon = ICONS[name];

  return (
    <span className={className} aria-hidden>
      <Icon size={16} />
    </span>
  );
}
