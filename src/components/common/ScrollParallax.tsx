"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { type ReactNode, useRef } from "react";

interface ScrollParallaxProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Restrained GPU-accelerated vertical scroll parallax for editorial image frames.
 */
export function ScrollParallax({
  children,
  offset = 18,
  className = "",
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
