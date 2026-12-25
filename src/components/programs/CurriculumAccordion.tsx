"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import type { CurriculumModule } from "@/data/programs";
import { Button } from "@/components/common/Button";

interface CurriculumAccordionProps {
  modules: CurriculumModule[];
}

export function CurriculumAccordion({ modules }: CurriculumAccordionProps) {
  const [openSet, setOpenSet] = useState<Record<number, boolean>>({ 0: true });

  const allExpanded = modules.every((_, idx) => Boolean(openSet[idx]));

  const toggleAll = () => {
    if (allExpanded) {
      setOpenSet({});
    } else {
      const next: Record<number, boolean> = {};
      modules.forEach((_, idx) => {
        next[idx] = true;
      });
      setOpenSet(next);
    }
  };

  const toggleIndex = (idx: number) => {
    setOpenSet((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-medium text-[#C6A66B]">
          Click any module card to explore skills and focus areas.
        </p>
        <Button onClick={toggleAll} variant="secondary" size="sm">
          {allExpanded ? "Collapse All Modules" : "Expand All Modules"}
        </Button>
      </div>

      <div className="space-y-3.5">
        {modules.map((mod, idx) => {
          const isOpen = Boolean(openSet[idx]);
          const panelId = `module-panel-${idx}`;
          const btnId = `module-btn-${idx}`;

          return (
            <div
              key={mod.number}
              className="overflow-hidden rounded-2xl border border-[#C6A66B]/45 bg-[#F5F1E8] transition-colors duration-300 hover:border-[#C6A66B]"
            >
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleIndex(idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A66B] sm:px-6 sm:py-5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                  <span className="inline-block w-fit rounded-full border border-[#C6A66B]/45 bg-[#C6A66B]/10 px-3 py-0.5 text-xs font-semibold tracking-wider text-[#C6A66B] uppercase">
                    {mod.number}
                  </span>
                  <span className="font-display text-lg font-semibold text-[#C6A66B] sm:text-xl">
                    {mod.title}
                  </span>
                </div>

                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C6A66B]/45 bg-[#C6A66B]/10 text-[#C6A66B]"
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[#C6A66B]/25 px-5 pt-4 pb-5 sm:px-6">
                      <p className="text-sm leading-relaxed text-[#C6A66B] sm:text-base">
                        {mod.summary}
                      </p>
                      <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                        {mod.focusPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 rounded-xl border border-[#C6A66B]/25 bg-[#C6A66B]/8 p-3 text-xs font-medium text-[#C6A66B] sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
