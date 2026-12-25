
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
            className="flex min-h-[290px] w-full max-w-[560px] flex-col justify-center rounded-[2rem] border border-[#C6A66B]/50 bg-[#F5F1E8] p-8 shadow-[0_18px_50px_rgba(198,166,107,0.15)] sm:min-h-[310px] sm:p-12"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C6A66B]/40 bg-[#C6A66B]/10 text-[#C6A66B]">
              <Icon className="h-8 w-8" />
            </div>

            <span className="mt-6 text-xs font-semibold tracking-[0.2em] text-[#C6A66B]/70">
              WHY ZUNOOO · 0{activeIndex + 1}
            </span>

            <h3 className="mt-3 font-display text-2xl font-semibold text-[#C6A66B] sm:text-3xl">
              {item.title}
            </h3>

            <p className="mt-4 max-w-lg text-base leading-8 text-[#C6A66B]">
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
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-9 bg-[#C6A66B]"
                : "w-2 bg-[#C6A66B]/35"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
