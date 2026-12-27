"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  tone?: "blue" | "purple" | "gold-on-ivory" | "ivory-on-gold";
}

export function FAQAccordion({
  items,
  tone = "blue",
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isPurple = tone === "purple" || tone === "ivory-on-gold";

  const cardClasses = isPurple
    ? "border-[#922BFF]/30 bg-white text-[#1A3B7A] hover:border-[#E000D8]/60"
    : "border-[#087BFF]/30 bg-white text-[#1A3B7A] hover:border-[#922BFF]/60";

  const iconWrapClasses = isPurple
    ? "border-[#E000D8]/35 bg-[#E000D8]/10 text-[#E000D8]"
    : "border-[#922BFF]/35 bg-[#922BFF]/10 text-[#922BFF]";

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${cardClasses}`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-current sm:px-6 sm:py-5"
            >
              <span className="font-display text-lg font-medium text-[#087BFF] sm:text-xl">
                {item.question}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${iconWrapClasses}`}
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-current/20 px-5 pt-3.5 pb-5 text-sm leading-relaxed sm:px-6 sm:text-base">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
