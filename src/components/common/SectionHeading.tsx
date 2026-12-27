"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "blue" | "purple" | "gold-on-ivory" | "ivory-on-gold";
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "blue",
  as = "h2",
}: SectionHeadingProps) {
  const prefersReduced = useReducedMotion();
  const isPurpleAccent = tone === "purple" || tone === "ivory-on-gold";
  const titleColor = isPurpleAccent ? "text-[#922BFF]" : "text-[#087BFF]";
  const eyebrowStyle = isPurpleAccent
    ? "border-[#E000D8]/40 bg-[#E000D8]/8 text-[#E000D8]"
    : "border-[#922BFF]/40 bg-[#922BFF]/10 text-[#922BFF]";
  const lineBg = isPurpleAccent
    ? "bg-gradient-to-r from-[#922BFF] to-[#E000D8]"
    : "bg-gradient-to-r from-[#087BFF] to-[#922BFF]";

  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  const HeadingTag = as;

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-[0.18em] uppercase ${eyebrowStyle}`}
        >
          {eyebrow}
        </span>
      )}

      <HeadingTag
        className={`font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl ${titleColor}`}
      >
        {title}
      </HeadingTag>

      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`h-0.5 w-16 origin-left rounded-full ${lineBg} ${
          align === "center" ? "origin-center" : ""
        }`}
      />

      {subtitle && (
        <p className="text-base leading-relaxed text-[#1A3B7A] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
