import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "accent" | "ghost";
type ButtonSize = "sm" | "md" | "lg" | "form";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
    external?: never;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white border border-primary hover:bg-primary-hover hover:border-primary-hover",
  secondary:
    "bg-surface text-primary border border-primary/25 hover:border-primary hover:bg-primary/5",
  outline:
    "bg-transparent text-primary border border-primary/35 hover:bg-primary hover:text-white hover:border-primary",
  accent:
    "bg-[#A9603F] text-white border border-[#A9603F] hover:bg-[#925032] hover:border-[#925032]",
  ghost:
    "bg-transparent text-primary border border-transparent hover:bg-primary/8",
};

/**
 * Standardized button sizes & radii:
 * - sm (36px, 12px radius): in-card actions
 * - md (44px, pill radius): standard page & navigation CTAs
 * - lg (52px, pill radius): hero & primary closing CTAs
 * - form (48px, 12px radius, 16px text): form submit CTA matching inputs
 */
const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 rounded-xl px-4 text-sm gap-1.5",
  md: "h-11 rounded-full px-6 text-[0.9375rem] gap-2",
  lg: "h-[52px] rounded-full px-7 text-base gap-2.5",
  form: "h-12 rounded-xl px-7 text-base gap-2",
};

export function getButtonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}) {
  return [
    "inline-flex items-center justify-center whitespace-nowrap font-medium tracking-[0.01em] transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "disabled:pointer-events-none disabled:opacity-55 cursor-pointer",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

/**
 * Primary interactive button supporting native buttons, internal Next.js Links, and external anchors.
 */
export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    fullWidth = false,
    leftIcon,
    rightIcon,
    className = "",
  } = props;

  const classes = getButtonClasses({ variant, size, fullWidth, className });

  const content = (
    <>
      {leftIcon ? <span className="shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const {
      href,
      external,
      children: _c,
      variant: _v,
      size: _s,
      fullWidth: _fw,
      leftIcon: _li,
      rightIcon: _ri,
      className: _cn,
      ...anchorProps
    } = props;
    void _c;
    void _v;
    void _s;
    void _fw;
    void _li;
    void _ri;
    void _cn;

    const isExternalProtocol =
      external ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:");

    if (isExternalProtocol) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          {...anchorProps}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const {
    type = "button",
    children: _c,
    variant: _v,
    size: _s,
    fullWidth: _fw,
    leftIcon: _li,
    rightIcon: _ri,
    className: _cn,
    ...buttonProps
  } = props;
  void _c;
  void _v;
  void _s;
  void _fw;
  void _li;
  void _ri;
  void _cn;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
