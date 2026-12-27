"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/data/siteContent";

interface MediaLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function MediaLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: MediaLightboxProps) {
  const prefersReduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#922BFF]/40 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? false : { scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#922BFF]/50 bg-white text-[#1A3B7A] shadow-2xl"
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between border-b border-[#922BFF]/20 px-5 py-3.5 sm:px-6">
              <div>
                <span className="text-xs font-semibold tracking-wider text-[#E000D8] uppercase">
                  {activeItem.category}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#087BFF] sm:text-xl">
                  {activeItem.title}
                </h3>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close media lightbox"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#922BFF]/50 bg-[#F4F6FF] text-[#922BFF] transition-colors hover:bg-gradient-to-r hover:from-[#922BFF] hover:to-[#E000D8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#922BFF]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Display */}
            <div className="relative aspect-[16/10] w-full bg-[#F4F6FF]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                className="object-contain p-2 sm:p-4"
                sizes="90vw"
              />
            </div>

            {/* Caption & Controls */}
            <div className="flex flex-col justify-between gap-4 border-t border-[#922BFF]/20 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="text-sm font-medium text-[#1A3B7A]">
                  {activeItem.caption}
                </p>
                <p className="mt-0.5 text-xs text-[#922BFF]">
                  {activeItem.context}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous gallery item"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#087BFF]/50 bg-[#F4F6FF] text-[#087BFF] transition-colors hover:bg-[#087BFF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087BFF]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="px-2 text-xs font-semibold text-[#922BFF]">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % items.length)}
                  aria-label="Next gallery item"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#087BFF]/50 bg-[#F4F6FF] text-[#087BFF] transition-colors hover:bg-[#087BFF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087BFF]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
