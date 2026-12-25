"use client";

import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";

export type ButtonVariant =
  | "primary" // Warm Gold fill, Ivory text
  | "secondary" // Ivory fill, Warm Gold border & text
  | "inverse" // Ivory fill on Gold surface, Gold text
  | "inverse-outline"; // Gold surface, Ivory border & text

export type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  icon?: ReactNode;
  className?: string;
  magnetic?: boolean;
}

interface ButtonAsLinkProps extends BaseButtonProps {
  href: string;
  onClick?: () => void;
  type?: never;
  disabled?: never;
  loading?: never;
}

interface ButtonAsActionProps extends BaseButtonProps {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
}

export type ButtonProps = ButtonAsLinkProps | ButtonAsActionProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#C6A66B] text-[#F5F1E8] border border-[#C6A66B] focus-visible:ring-[#C6A66B] focus-visible:ring-offset-[#F5F1E8]",
  secondary:
    "bg-[#F5F1E8] text-[#C6A66B] border border-[#C6A66B] focus-visible:ring-[#C6A66B] focus-visible:ring-offset-[#F5F1E8]",
  inverse:
    "bg-[#F5F1E8] text-[#C6A66B] border border-[#F5F1E8] focus-visible:ring-[#F5F1E8] focus-visible:ring-offset-[#C6A66B]",
  "inverse-outline":
    "bg-[#C6A66B] text-[#F5F1E8] border border-[#F5F1E8] focus-visible:ring-[#F5F1E8] focus-visible:ring-offset-[#C6A66B]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm gap-2",
  md: "px-6 py-3 text-sm sm:text-base gap-2.5",
  lg: "px-7 py-3.5 text-base gap-3",
};

/**
 * Animated primary/secondary CTA button strictly using Warm Gold (#C6A66B)
 * and Ivory (#F5F1E8), featuring spring elevation, shimmer sweep, and
 * gentle magnetic pointer responsiveness.
 */
export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    showArrow = false,
    icon,
    className = "",
    magnetic = true,
  } = props;

  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 280, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 280, damping: 20 });

  const isDisabled = "disabled" in props && (props.disabled || props.loading);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced || !magnetic || isDisabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    rawX.set(offsetX);
    rawY.set(offsetY);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const shimmerColor =
    variant === "primary" || variant === "inverse-outline"
      ? "bg-[#F5F1E8]/25"
      : "bg-[#C6A66B]/15";

  const sharedClasses = `group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 select-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${
    isDisabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
  } ${className}`;

  const innerContent = (
    <>
      {/* Animated diagonal sheen sweep */}
      {!prefersReduced && !isDisabled && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 ${shimmerColor} opacity-0 transition-all duration-700 ease-out group-hover:left-[125%] group-hover:opacity-100`}
        />
      )}

      {/* Subtle border ring pulse on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-current opacity-0 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:opacity-30"
      />

      <span className="relative z-10 inline-flex items-center gap-2">
        {"loading" in props && props.loading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          icon
        )}
        <span>{children}</span>
        {showArrow && (
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5"
            aria-hidden="true"
          />
        )}
      </span>
    </>
  );

  const motionProps = {
    style: prefersReduced ? undefined : { x: springX, y: springY },
    whileHover: prefersReduced || isDisabled ? undefined : { y: -2, scale: 1.02 },
    whileTap: prefersReduced || isDisabled ? undefined : { scale: 0.97, y: 0 },
    transition: { type: "spring" as const, stiffness: 360, damping: 24 },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
  };

  if ("href" in props && props.href) {
    return (
      <motion.div className="inline-block" {...motionProps}>
        <Link href={props.href} onClick={props.onClick} className={sharedClasses}>
          {innerContent}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={isDisabled}
      className={sharedClasses}
      {...motionProps}
    >
      {innerContent}
    </motion.button>
  );
}
