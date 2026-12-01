import { Eye } from "lucide-react";
import { ButtonLink, type ButtonLinkProps } from "~/components/ui/Button/ButtonLink";

export interface ResumeButtonProps extends Omit<ButtonLinkProps, "icon" | "children" | "aria-label"> {
  /** Visible label, e.g. "Resume". */
  label: string;
  /** Accessible name, e.g. "View résumé (opens in a new tab)". */
  ariaLabel: string;
}

/** The résumé button: a label plus an Eye icon. It opens the shared résumé link in a new tab. */
export function ResumeButton({ label, ariaLabel, ...rest }: ResumeButtonProps) {
  return (
    <ButtonLink icon={<Eye size={16} aria-hidden />} aria-label={ariaLabel} {...rest}>
      {label}
    </ButtonLink>
  );
}
