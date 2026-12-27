"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { MouseEvent } from "react";

interface AnimatedImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  ambient?: boolean;
  tilt?: boolean;
  priority?: boolean;
  badge?: string;
  frameVariant?: "blue" | "purple" | "gold" | "ivory";
}

/**
 * Animated image frame with viewport reveal, optional slow ambient Ken Burns motion,
 * hover zoom, pointer micro-tilt, and animated corner brackets in Electric Blue,
 * Neon Purple, and Magenta.
 */
export function AnimatedImage({
  src,
  alt,
  aspectClass = "aspect-[4/3]",
  className = "",
  imgClassName = "",
  ambient = false,
  tilt = true,
  priority = false,
  badge,
  frameVariant = "blue",
}: AnimatedImageProps) {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-2.5, 2.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2.5, -2.5]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !tilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const borderColor =
    frameVariant === "purple" ? "border-[#922BFF]/55" : "border-[#087BFF]/55";
  const bracketColor =
    frameVariant === "purple" ? "border-[#E000D8]" : "border-[#922BFF]";

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={
        prefersReduced || !tilt
          ? undefined
          : {
              perspective: 900,
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-2xl border ${borderColor} bg-[#F4F6FF] ${aspectClass} ${className}`}
    >
      {/* Animated image scale & optional gentle ambient float */}
      <motion.div
        className="relative h-full w-full"
        initial={prefersReduced ? false : { scale: 1.07 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          animate={
            ambient && !prefersReduced
              ? {
                  scale: [1, 1.045, 1],
                }
              : undefined
          }
          transition={
            ambient && !prefersReduced
              ? {
                  duration: 14,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : undefined
          }
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
            className={`object-cover ${imgClassName}`}
          />
        </motion.div>
      </motion.div>

      {/* Subtle light sheen sweeping across image on hover */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F4F6FF]/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
        />
      )}

      {/* Animated secondary accent inner corner brackets */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 left-3 h-5 w-5 border-t-2 border-l-2 ${bracketColor} opacity-85 transition-all duration-300 group-hover:top-2.5 group-hover:left-2.5 group-hover:h-7 group-hover:w-7`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 bottom-3 h-5 w-5 border-r-2 border-b-2 ${bracketColor} opacity-85 transition-all duration-300 group-hover:right-2.5 group-hover:bottom-2.5 group-hover:h-7 group-hover:w-7`}
      />

      {badge && (
        <span className="absolute bottom-3 left-3 rounded-full border border-white/70 bg-gradient-to-r from-[#087BFF] to-[#922BFF] px-3.5 py-1 text-xs font-medium tracking-wider text-white uppercase shadow-sm">
          {badge}
        </span>
      )}
    </motion.div>
  );
}
