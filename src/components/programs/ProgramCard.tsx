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
      className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#C6A66B]/45 bg-[#F5F1E8] p-4 transition-shadow duration-300 hover:border-[#C6A66B] hover:shadow-[0_18px_40px_-16px_rgba(198,166,107,0.45)] sm:p-5"
    >
      <div>
        <AnimatedImage
          src={program.image}
          alt={program.imageAlt}
          aspectClass="aspect-[4/3]"
          badge={`${program.modules.length} Modules`}
          tilt={true}
        />

        <div className="mt-5 space-y-2.5 px-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#C6A66B]">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#C6A66B]/35 bg-[#C6A66B]/10 px-2.5 py-0.5">
              <Layers className="h-3 w-3" aria-hidden="true" />
              {program.modules.length} Modules
            </span>
            {program.examPrepared && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#C6A66B]/35 bg-[#C6A66B]/10 px-2.5 py-0.5">
                <Award className="h-3 w-3" aria-hidden="true" />
                Grade Exam Prep
              </span>
            )}
          </div>

          <h3 className="font-display text-2xl font-semibold text-[#C6A66B]">
            {program.name}
          </h3>

          <p className="text-sm leading-relaxed text-[#C6A66B]">
            {program.summary}
          </p>
        </div>
      </div>

      <div className="mt-6 border-t border-[#C6A66B]/25 pt-4">
        <Button
          href={`/programs/${program.slug}`}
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
