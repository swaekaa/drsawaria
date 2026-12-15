"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Subtle scroll progress bar anchored beneath the sticky navigation header.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-[2.5px] w-full origin-left bg-gradient-to-r from-primary via-accent to-primary"
    />
  );
}
