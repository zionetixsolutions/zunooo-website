
"use client";

import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingDemoButton() {
  return (
    <motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{
    opacity: 1,
    scale: 1,
    y: [0, -10, 0],
  }}
  transition={{
    opacity: { duration: 0.4 },
    scale: { duration: 0.4 },
    y: {
      duration: 2.2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }}
  className="fixed bottom-6 right-5 z-50 sm:bottom-8 sm:right-8"
>
      
<Link
  href="/free-demo"
  aria-label="Book a free demo"
  className="group flex h-14 w-14 items-center justify-start gap-3 overflow-hidden rounded-full border border-[#C6A66B] bg-[#C6A66B] text-[#F5F1E8] shadow-[0_8px_25px_rgba(0,0,0,0.22)] transition-all duration-300 ease-in-out hover:w-48 hover:rounded-2xl hover:shadow-[0_12px_35px_rgba(0,0,0,0.30)] focus-visible:w-48 focus-visible:rounded-2xl"
>
  <span className="flex h-14 w-14 shrink-0 items-center justify-center">
    <CalendarDays size={22} strokeWidth={1.8} />
  </span>

  <span className="whitespace-nowrap pr-4 text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
    Book Free Demo
  </span>
</Link>

    </motion.div>
  );
}
