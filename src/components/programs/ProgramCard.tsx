"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, Layers } from "lucide-react";
import type { ProgramData } from "@/data/programs";
import { AnimatedImage } from "@/components/common/AnimatedImage";
import { Button } from "@/components/common/Button";

interface ProgramCardProps {
  program: ProgramData;
  index?: number;
}

export function ProgramCard({ program, index = 0 }: ProgramCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={prefersReduced ? undefined : { y: -6 }}
      className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#922BFF]/30 bg-white p-4 transition-all duration-300 hover:border-[#E000D8]/60 hover:shadow-[0_18px_40px_-16px_rgba(146,43,255,0.32)] sm:p-5"
    >
      <div>
        <AnimatedImage
          src={program.image}
          alt={program.imageAlt}
          aspectClass="aspect-[4/3]"
          badge={`${program.modules.length} Modules`}
          frameVariant={index % 2 === 0 ? "blue" : "purple"}
          tilt={true}
        />

        <div className="mt-5 space-y-2.5 px-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#922BFF]">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#922BFF]/35 bg-[#922BFF]/10 px-2.5 py-0.5 text-[#922BFF]">
              <Layers className="h-3 w-3 text-[#E000D8]" aria-hidden="true" />
              {program.modules.length} Modules
            </span>
            {program.examPrepared && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#087BFF]/35 bg-[#087BFF]/10 px-2.5 py-0.5 text-[#087BFF]">
                <Award className="h-3 w-3 text-[#087BFF]" aria-hidden="true" />
                Grade Exam Prep
              </span>
            )}
          </div>

          <h3 className="font-display text-2xl font-semibold text-[#087BFF] transition-colors group-hover:text-[#922BFF]">
            {program.name}
          </h3>

          <p className="text-sm leading-relaxed text-[#1A3B7A]">
            {program.summary}
          </p>
        </div>
      </div>

      <div className="mt-6 border-t border-[#922BFF]/15 pt-4">
        <Button
          href={`/programs/${program.slug}`}
          aria-label={`Explore ${program.name} program`}
          variant="primary"
          size="md"
          showArrow
          className="w-full"
        >
          Explore Program
        </Button>
      </div>
    </motion.article>
  );
}
