import type { ReactNode } from "react";
import { DisplayHeading, Eyebrow, LeadText } from "./Typography";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  size?: "hero" | "section" | "card";
  tone?: "default" | "light";
  headingId?: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Editorial section header combining eyebrow label, serif heading, and optional lead copy.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  size = "section",
  tone = "default",
  headingId,
  action,
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const wrapperAlign = isCentered ? "mx-auto text-center max-w-2xl" : "max-w-2xl";

  return (
    <div
      className={`${
        action && !isCentered
          ? "flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          : ""
      } ${className}`.trim()}
    >
      <div className={`space-y-3 ${wrapperAlign}`.trim()}>
        {eyebrow ? (
          <Eyebrow tone={tone === "light" ? "light" : "accent"}>
            {eyebrow}
          </Eyebrow>
        ) : null}
        <DisplayHeading as={as} size={size} tone={tone} id={headingId}>
          {title}
        </DisplayHeading>
        {description ? (
          <LeadText tone={tone === "light" ? "light" : "muted"}>
            {description}
          </LeadText>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
