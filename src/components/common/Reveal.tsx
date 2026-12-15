"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealDirection = "up" | "left" | "right" | "scale";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: RevealDirection;
  distance?: number;
  className?: string;
}

/**
 * Smooth scroll-triggered reveal animation supporting directional glides and scale.
 * Automatically respects prefers-reduced-motion via MotionProvider.
 */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  distance = 26,
  className = "",
}: RevealProps) {
  const initial =
    direction === "left"
      ? { opacity: 0, x: -distance, y: 0, scale: 1 }
      : direction === "right"
        ? { opacity: 0, x: distance, y: 0, scale: 1 }
        : direction === "scale"
          ? { opacity: 0, x: 0, y: 12, scale: 0.96 }
          : { opacity: 0, x: 0, y: distance, scale: 0.99 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.58,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
