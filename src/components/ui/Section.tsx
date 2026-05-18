import type { ReactNode } from "react";
import { theme } from "../../design-system/theme";

type SectionProps = {
  children: ReactNode;
  id?: string;
  variant?: keyof typeof theme.section;
  className?: string;
};

export function Section({ children, id, variant = "default", className = "" }: SectionProps) {
  return (
    <section id={id} className={`${theme.section[variant]} ${className}`.trim()}>
      {children}
    </section>
  );
}
