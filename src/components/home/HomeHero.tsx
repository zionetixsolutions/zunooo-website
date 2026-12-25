
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Music, Sparkles } from "lucide-react";
import { Button } from "@/components/common/Button";

export function HomeHero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[650px] items-center justify-center overflow-hidden bg-[#C6A66B] sm:min-h-[720px] lg:min-h-[calc(100vh-80px)]">

      {/* Full Background Video */}
      {!prefersReduced ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-conservatory.jpg"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          aria-hidden="true"
        >
          <source
            src="/videos/home-bg.mp4"
            type="video/mp4"
          />
        </video>
      ) : (
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hero-conservatory.jpg')",
          }}
        />
      )}

      {/* Brand Overlay for Text Readability */}
      <div className="absolute inset-0 -z-10 bg-[#C6A66B]/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#C6A66B]/20 via-[#C6A66B]/35 to-[#C6A66B]/65" />

      {/* Decorative Arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#F5F1E8]/20"
      />

      {/* Hero Content */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto w-full max-w-5xl px-5 py-24 text-center sm:px-8"
      >
        <motion.span
          initial={prefersReduced ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#F5F1E8]/50 bg-[#C6A66B]/30 px-5 py-2 text-xs font-semibold tracking-[0.2em] text-[#F5F1E8] uppercase backdrop-blur-sm"
        >
          <Sparkles className="h-4 w-4" />
          Structured Music Education
        </motion.span>

        <h1 className="mx-auto max-w-4xl font-display text-4xl leading-[1.12] font-semibold tracking-tight text-[#F5F1E8] sm:text-5xl md:text-6xl lg:text-7xl">
          Turn Your Love for Music into Confidence &amp; Skill.
        </h1>

        <p className="mx-auto mt-7 max-w-3xl text-base leading-relaxed text-[#F5F1E8] sm:text-lg lg:text-xl">
          ZUNOOO offers structured, expressive music education for children,
          teenagers, and adults across five dedicated Master Programs:
          Piano, Guitar, Drums, Keyboard, and Carnatic Vocal — paired with
          international grade examination preparation.
        </p>

        {/* CTA Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href="/programs" variant="primary" size="lg" showArrow>
            Explore Programs
          </Button>

          <Button href="/free-demo" variant="secondary" size="lg" showArrow>
            Book a Free Demo
          </Button>
        </div>

        {/* Trust Highlights */}
        <div className="mx-auto mt-14 grid max-w-lg grid-cols-2 gap-8 border-t border-[#F5F1E8]/40 pt-7">
          <div>
            <p className="font-display text-3xl font-semibold text-[#F5F1E8] sm:text-4xl">
              5
            </p>
            <p className="mt-1 text-sm font-medium text-[#F5F1E8]">
              Master Programs
            </p>
          </div>

          <div>
            <p className="font-display text-3xl font-semibold text-[#F5F1E8] sm:text-4xl">
              1-on-1
            </p>
            <p className="mt-1 text-sm font-medium text-[#F5F1E8]">
              Individual Pathways
            </p>
          </div>
        </div>
      </motion.div>

      {/* Floating Free Demo Card */}
      <motion.a
        href="/free-demo"
        initial={prefersReduced ? false : { opacity: 0, y: 15 }}
        animate={
          prefersReduced
            ? false
            : { opacity: 1, y: [0, -5, 0] }
        }
        transition={{
          opacity: { duration: 0.7, delay: 0.4 },
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-5 right-5 hidden max-w-xs items-center gap-3 rounded-2xl border border-[#C6A66B]/50 bg-[#F5F1E8] px-4 py-3 shadow-xl sm:flex lg:bottom-8 lg:right-10"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C6A66B] text-[#F5F1E8]">
          <Music className="h-5 w-5" />
        </span>

        <span>
          <span className="block text-xs font-semibold tracking-wider text-[#C6A66B] uppercase">
            Free Demo Assessment
          </span>
          <span className="block text-xs text-[#C6A66B]">
            Begin with a personal level check &amp; learning plan.
          </span>
        </span>
      </motion.a>
    </section>
  );
}
