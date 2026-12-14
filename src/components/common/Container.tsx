import type { ElementType, ReactNode } from "react";

type ContainerSize = "default" | "narrow" | "wide";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: ContainerSize;
  as?: ElementType;
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: "max-w-4xl",
  default: "max-w-[75rem]",
  wide: "max-w-[84rem]",
};

/**
 * Responsive horizontal layout container with consistent gutter padding.
 */
export function Container({
  children,
  className = "",
  size = "default",
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full px-5 sm:px-6 lg:px-8 ${SIZE_CLASSES[size]} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
