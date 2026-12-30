
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Layers,
  Music2,
  Compass,
  Sparkles,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/siteContent";

const icons = [Layers, Music2, Compass, Sparkles];

export function WhyChooseCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WHY_CHOOSE_ITEMS.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [paused, reduceMotion]);

  const item = WHY_CHOOSE_ITEMS[activeIndex];
  const Icon = icons[activeIndex % icons.length];

  return (
    <div
      className="flex w-full flex-col items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative flex min-h-[340px] w-full max-w-2xl items-center justify-center overflow-hidden px-4 sm:min-h-[370px]">

        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={activeIndex}
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: 180 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: -180 }
            }
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex min-h-[290px] w-full max-w-[560px] flex-col justify-center rounded-[2rem] border border-[#922BFF]/35 bg-white p-8 shadow-[0_18px_50px_rgba(146,43,255,0.14)] sm:min-h-[310px] sm:p-12"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E000D8]/30 bg-gradient-to-br from-[#087BFF]/12 via-[#922BFF]/12 to-[#E000D8]/12 text-[#922BFF]">
              <Icon className="h-8 w-8" />
            </div>

            <span className="mt-6 text-xs font-semibold tracking-[0.2em] text-[#A00098]">
              WHY ZUNOOO · 0{activeIndex + 1}
            </span>

            <h3 className="mt-3 font-display text-2xl font-semibold text-[#0756B3] sm:text-3xl">
              {item.title}
            </h3>

            <p className="mt-4 max-w-lg text-base leading-8 text-[#1A3B7A]">
              {item.description}
            </p>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center gap-3">
        {WHY_CHOOSE_ITEMS.map((item, index) => (
  <button
    key={item.title}
    onClick={() => setActiveIndex(index)}
    aria-label={`Show feature ${index + 1}`}
    aria-current={activeIndex === index ? "true" : undefined}
    className="flex h-12 w-12 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0756B3] focus-visible:ring-offset-2"
  >
    <span
      className={`block h-2 rounded-full transition-all duration-300 ${
        activeIndex === index
          ? "w-9 bg-gradient-to-r from-[#087BFF] via-[#922BFF] to-[#E000D8]"
          : "w-2 bg-[#922BFF]/30"
      }`}
    />
  </button>
))}
      </div>
    </div>
  );
}
