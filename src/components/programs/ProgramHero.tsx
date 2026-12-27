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
    <section className="border-b border-[#922BFF]/20 bg-[#F4F6FF] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-wide text-[#087BFF] sm:text-sm">
            <li>
              <Link href="/" className="hover:text-[#922BFF] hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#E000D8]" />
            </li>
            <li>
              <Link href="/programs" className="hover:text-[#922BFF] hover:underline">
                Programs
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#E000D8]" />
            </li>
            <li aria-current="page" className="font-semibold text-[#922BFF]">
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
            <span className="inline-flex items-center rounded-full border border-[#922BFF]/40 bg-[#922BFF]/10 px-4 py-1 text-xs font-semibold tracking-[0.18em] text-[#922BFF] uppercase">
              {program.modules.length}-Module Curriculum
            </span>

            <h1 className="font-display text-4xl leading-tight font-semibold text-[#087BFF] sm:text-5xl">
              {program.name}
            </h1>

            <p className="font-display text-xl italic text-[#922BFF] sm:text-2xl">
              &ldquo;{program.tagline}&rdquo;
            </p>

            <p className="text-base leading-relaxed text-[#1A3B7A] sm:text-lg">
              {program.introduction}
            </p>

            {program.courseSpecificNote && (
              <div className="flex items-start gap-3 rounded-2xl border border-[#E000D8]/45 bg-[#E000D8]/8 p-4 text-sm font-medium text-[#1A3B7A]">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#E000D8]" aria-hidden="true" />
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
