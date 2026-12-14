import type { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  tone?: "accent" | "light" | "primary";
  className?: string;
}

const EYEBROW_TONES = {
  accent: "text-accent-deep",
  primary: "text-primary",
  light: "text-secondary",
};

export function Eyebrow({
  children,
  tone = "accent",
  className = "",
}: EyebrowProps) {
  return (
    <p
      className={`font-sans text-xs font-semibold uppercase tracking-[0.14em] ${EYEBROW_TONES[tone]} ${className}`.trim()}
    >
      {children}
    </p>
  );
}

interface DisplayHeadingProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "hero" | "section" | "card";
  tone?: "default" | "light";
  id?: string;
  className?: string;
}

const HEADING_SIZES = {
  hero: "text-[2.25rem] sm:text-[3rem] lg:text-[3.75rem] leading-[1.08] tracking-[-0.02em]",
  section:
    "text-[1.875rem] sm:text-[2.25rem] lg:text-[2.75rem] leading-[1.14] tracking-[-0.015em]",
  card: "text-[1.3125rem] sm:text-[1.5rem] leading-[1.25] tracking-[-0.01em]",
};

export function DisplayHeading({
  children,
  as: Tag = "h2",
  size = "section",
  tone = "default",
  id,
  className = "",
}: DisplayHeadingProps) {
  const colorClass = tone === "light" ? "text-white" : "text-foreground";
  return (
    <Tag
      id={id}
      className={`font-serif font-normal ${HEADING_SIZES[size]} ${colorClass} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}

interface LeadTextProps {
  children: ReactNode;
  tone?: "muted" | "default" | "light";
  className?: string;
}

export function LeadText({
  children,
  tone = "muted",
  className = "",
}: LeadTextProps) {
  const colorClass =
    tone === "light"
      ? "text-white/85"
      : tone === "default"
        ? "text-foreground"
        : "text-muted";

  return (
    <p
      className={`text-base sm:text-lg leading-relaxed ${colorClass} ${className}`.trim()}
    >
      {children}
    </p>
  );
}
