"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Info } from "lucide-react";
import type { ProgramData } from "@/data/programs";
import { AnimatedImage } from "@/components/common/AnimatedImage";
import { Button } from "@/components/common/Button";

interface ProgramHeroProps {
  program: ProgramData;
}

export function ProgramHero({ program }: ProgramHeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-b border-[#C6A66B]/30 bg-[#F5F1E8] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-wide text-[#C6A66B] sm:text-sm">
            <li>
              <Link href="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link href="/programs" className="hover:underline">
                Programs
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="font-semibold">
              {program.name}
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-6"
          >
            <span className="inline-flex items-center rounded-full border border-[#C6A66B]/45 bg-[#C6A66B]/10 px-4 py-1 text-xs font-semibold tracking-[0.18em] text-[#C6A66B] uppercase">
              {program.modules.length}-Module Master Curriculum
            </span>

            <h1 className="font-display text-4xl leading-tight font-semibold text-[#C6A66B] sm:text-5xl">
              {program.name}
            </h1>

            <p className="font-display text-xl italic text-[#C6A66B] sm:text-2xl">
              &ldquo;{program.tagline}&rdquo;
            </p>

            <p className="text-base leading-relaxed text-[#C6A66B] sm:text-lg">
              {program.introduction}
            </p>

            {program.courseSpecificNote && (
              <div className="flex items-start gap-3 rounded-2xl border border-[#C6A66B] bg-[#C6A66B]/12 p-4 text-sm font-medium text-[#C6A66B]">
                <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <p>{program.courseSpecificNote}</p>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                href={`/free-demo?program=${encodeURIComponent(program.shortName)}`}
                variant="primary"
                size="lg"
                showArrow
              >
                Book a Free Demo
              </Button>
              <Button href="#curriculum" variant="secondary" size="lg">
                View {program.modules.length} Modules
              </Button>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <AnimatedImage
              src={program.image}
              alt={program.imageAlt}
              aspectClass="aspect-[4/3]"
              ambient
              priority
              badge={program.shortName}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
