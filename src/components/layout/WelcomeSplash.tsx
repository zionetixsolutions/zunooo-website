
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function WelcomeSplash() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const prefersReduced = useReducedMotion();

  // Play only once per browser session
  useEffect(() => {
    const alreadyPlayed = sessionStorage.getItem("zunooo-splash-played");

    if (!alreadyPlayed) {
      sessionStorage.setItem("zunooo-splash-played", "true");
      setVisible(true);
    }
  }, []);

  // Automatically close after the animation
  useEffect(() => {
    if (!visible || closing) return;

    const timer = window.setTimeout(
      () => setClosing(true),
      prefersReduced ? 1800 : 4800
    );

    return () => window.clearTimeout(timer);
  }, [visible, closing, prefersReduced]);

  // Smooth exit
  useEffect(() => {
    if (!closing) return;

    const timer = window.setTimeout(() => setVisible(false), 700);

    return () => window.clearTimeout(timer);
  }, [closing]);

  const particles = [
    { left: "12%", top: "22%", delay: 0 },
    { left: "82%", top: "18%", delay: 0.5 },
    { left: "18%", top: "75%", delay: 1 },
    { left: "88%", top: "72%", delay: 1.5 },
    { left: "50%", top: "12%", delay: 0.8 },
    { left: "70%", top: "88%", delay: 1.2 },
    { left: "30%", top: "40%", delay: 0.3 },
    { left: "92%", top: "45%", delay: 1.8 },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="zunooo-splash"
          initial={{ opacity: 1 }}
          animate={{ opacity: closing ? 0 : 1 }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#02020A] text-white"
        >
          {/* Background atmosphere */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-[-20%] top-[15%] h-[55vw] w-[55vw] rounded-full bg-[#087BFF]/15 blur-[100px]" />
            <div className="absolute right-[-20%] top-[15%] h-[55vw] w-[55vw] rounded-full bg-[#E000D8]/15 blur-[100px]" />
            <div className="absolute bottom-[-35%] left-[25%] h-[60vw] w-[60vw] rounded-full bg-[#922BFF]/10 blur-[120px]" />

            {/* Star particles */}
            {particles.map((particle, index) => (
              <motion.span
                key={index}
                className="absolute h-1 w-1 rounded-full bg-white shadow-[0_0_12px_3px_rgba(8,123,255,0.8)]"
                style={{ left: particle.left, top: particle.top }}
                animate={
                  prefersReduced
                    ? { opacity: 0.5 }
                    : {
                        opacity: [0.15, 1, 0.15],
                        scale: [0.7, 1.5, 0.7],
                      }
                }
                transition={{
                  duration: 2.5,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          

          {/* Main content */}
          <div className="relative z-10 flex w-full flex-col items-center px-5 text-center">
           

{/* Circular Logo Reveal */}
<motion.div
  initial={
    prefersReduced
      ? { opacity: 1, scale: 1 }
      : { opacity: 0, scale: 0.65, filter: "blur(18px)" }
  }
  animate={{
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
  }}
  transition={{ duration: 1.5, delay: 0.25, ease: "easeOut" }}
  className="relative aspect-square w-[min(68vw,280px)] overflow-hidden rounded-full sm:w-[min(48vw,360px)] md:w-[min(42vw,420px)] lg:w-[460px]"
>
  {/* Blue and magenta glow */}
  <motion.div
    className="absolute inset-[12%] rounded-full bg-[#087BFF]/30 blur-[55px]"
    animate={
      prefersReduced
        ? {}
        : {
            opacity: [0.35, 0.8, 0.35],
            scale: [0.9, 1.15, 0.9],
          }
    }
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />

  {/* Circular logo mask */}
  <Image
    src="/logo/logo.webp"
    alt="ZUNOOO"
    fill
    priority
    sizes="(max-width: 640px) 68vw, (max-width: 1024px) 42vw, 460px"
    className="relative z-10 rounded-full object-cover"
  />
</motion.div>


            {/* Brand subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="mt-2 text-[9px] font-semibold uppercase tracking-[0.3em] text-white/65 sm:mt-3 sm:text-xs sm:tracking-[0.45em]"
            >
              Institute of Music & Audio Technology
            </motion.p>

            {/* Loading bar */}
            <div className="mt-9 w-[min(65vw,280px)] sm:mt-12 sm:w-[320px]">
              <div className="h-[3px] overflow-hidden rounded-full bg-white/15 shadow-[0_0_10px_rgba(8,123,255,0.2)]">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: prefersReduced ? 0.5 : 4.3,
                    ease: "easeInOut",
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-[#087BFF] via-[#922BFF] to-[#E000D8] shadow-[0_0_12px_2px_rgba(146,43,255,0.8)]"
                />
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-4 text-[10px] font-medium uppercase tracking-[0.4em] text-white/70 sm:text-xs"
              >
                Loading Experience
              </motion.p>
            </div>
          </div>

          {/* Skip intro */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            type="button"
            onClick={() => setClosing(true)}
            className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-lg transition-colors hover:border-[#E000D8]/70 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E000D8] sm:right-8 sm:top-8 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Skip Intro →
          </motion.button>

          {/* Bottom brand signature */}
          <div className="absolute bottom-6 text-[9px] tracking-[0.25em] text-white/30 sm:bottom-8 sm:text-[10px]">
            ZUNOOO © MUSIC • TECHNOLOGY • CREATIVITY
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
