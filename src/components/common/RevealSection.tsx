"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}

/**
 * Light scroll-triggered entrance reveal that stays visible when reduced motion is enabled.
 */
export function RevealSection({
  children,
  className = "",
  delay = 0,
  id,
}: RevealSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      id={id}
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
