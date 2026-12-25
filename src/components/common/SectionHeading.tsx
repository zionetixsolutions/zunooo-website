"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "gold-on-ivory" | "ivory-on-gold";
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "gold-on-ivory",
  as = "h2",
}: SectionHeadingProps) {
  const prefersReduced = useReducedMotion();
  const textColor =
    tone === "gold-on-ivory" ? "text-[#C6A66B]" : "text-[#F5F1E8]";
  const lineBg = tone === "gold-on-ivory" ? "bg-[#C6A66B]" : "bg-[#F5F1E8]";
  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  const HeadingTag = as;

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-[0.18em] uppercase ${
            tone === "gold-on-ivory"
              ? "border-[#C6A66B]/40 bg-[#C6A66B]/10 text-[#C6A66B]"
              : "border-[#F5F1E8]/50 bg-[#F5F1E8]/15 text-[#F5F1E8]"
          }`}
        >
          {eyebrow}
        </span>
      )}

      <HeadingTag
        className={`font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl ${textColor}`}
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
        <p className={`text-base leading-relaxed sm:text-lg ${textColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
