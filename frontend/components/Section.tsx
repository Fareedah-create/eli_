import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  ariaLabelledBy?: string;
  className?: string;
  children: ReactNode;
};

export default function Section({ id, ariaLabelledBy, className = "", children }: SectionProps) {
  return (
    <section id={id} className={`section ${className}`.trim()} aria-labelledby={ariaLabelledBy}>
      {children}
    </section>
  );
}
