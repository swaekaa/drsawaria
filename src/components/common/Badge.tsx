import type { ReactNode } from "react";

type BadgeTone = "sage" | "ivory" | "terracotta" | "forest";

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const BADGE_TONES: Record<BadgeTone, string> = {
  sage: "bg-secondary/25 text-primary border-secondary/50",
  ivory: "bg-background text-foreground border-border",
  terracotta: "bg-accent/12 text-[#8c523b] border-accent/30",
  forest: "bg-primary text-white border-primary",
};

/**
 * Restrained pill badge for clinic tags, credentials, and category labels.
 */
export function Badge({
  children,
  tone = "sage",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${BADGE_TONES[tone]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
