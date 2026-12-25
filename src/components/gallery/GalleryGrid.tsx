"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Expand } from "lucide-react";
import type { GalleryItem } from "@/data/siteContent";
import { MediaLightbox } from "@/components/gallery/MediaLightbox";

const CATEGORIES = [
  "All",
  "Piano",
  "Guitar",
  "Drums",
  "Keyboard",
  "Carnatic Vocal",
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

interface GalleryGridProps {
  items: GalleryItem[];
}

export function GalleryGrid({ items }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Category Filters */}
      <div
        role="tablist"
        aria-label="Filter gallery by program"
        className="flex flex-wrap items-center justify-center gap-2.5"
      >
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={`relative cursor-pointer overflow-hidden rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F1E8] ${
                isSelected
                  ? "border-[#C6A66B] bg-[#C6A66B] text-[#F5F1E8]"
                  : "border-[#C6A66B]/55 bg-[#F5F1E8] text-[#C6A66B] hover:border-[#C6A66B] hover:bg-[#C6A66B]/10"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Animated Gallery Cards Grid */}
      <motion.div
        layout={!prefersReduced}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout={!prefersReduced}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              whileHover={prefersReduced ? undefined : { y: -5 }}
              onClick={() => setLightboxIndex(idx)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#C6A66B]/45 bg-[#F5F1E8] p-4 text-left transition-shadow duration-300 hover:border-[#C6A66B] hover:shadow-[0_16px_36px_-14px_rgba(198,166,107,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#C6A66B]/40 bg-[#F5F1E8]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Animated hover corner frame & expand pill */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 h-5 w-5 border-t-2 border-l-2 border-[#C6A66B] transition-all duration-300 group-hover:h-7 group-hover:w-7"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 h-5 w-5 border-r-2 border-b-2 border-[#C6A66B] transition-all duration-300 group-hover:h-7 group-hover:w-7"
                />

                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F1E8]/80 bg-[#C6A66B] text-[#F5F1E8] opacity-90 transition-transform duration-300 group-hover:scale-110">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>

                <span className="absolute bottom-3 left-3 rounded-full border border-[#F5F1E8]/70 bg-[#C6A66B] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#F5F1E8] uppercase">
                  {item.category}
                </span>
              </div>

              <div className="mt-4 space-y-1.5 px-1">
                <h3 className="font-display text-xl font-semibold text-[#C6A66B]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#C6A66B]">
                  {item.caption}
                </p>
                <p className="pt-1 text-xs font-medium tracking-wide text-[#C6A66B]">
                  {item.context}
                </p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <MediaLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
