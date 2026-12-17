import type { ReactNode } from "react";

type SectionTone = "ivory" | "white" | "sage" | "warm" | "forest";
type SectionSpacing = "default" | "compact" | "spacious" | "none";

interface SectionProps {
  children: ReactNode;
  id?: string;
  ariaLabelledBy?: string;
  tone?: SectionTone;
  spacing?: SectionSpacing;
  bordered?: boolean;
  className?: string;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  ivory: "bg-background text-foreground",
  white: "bg-surface text-foreground",
  sage: "bg-surface-sage text-foreground",
  warm: "bg-surface-warm text-foreground",
  forest: "bg-primary text-white",
};

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  none: "",
  compact: "py-8 lg:py-10",
  default: "py-8 sm:py-12 lg:py-16",
  spacious: "py-10 sm:py-14 lg:py-[88px]",
};

/**
 * Semantic section wrapper providing consistent rhythm, surface tone, and optional hairline dividers.
 */
export function Section({
  children,
  id,
  ariaLabelledBy,
  tone = "ivory",
  spacing = "default",
  bordered = false,
  className = "",
}: SectionProps) {
  const borderClass = bordered ? "border-y border-border" : "";

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`${TONE_CLASSES[tone]} ${SPACING_CLASSES[spacing]} ${borderClass} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
