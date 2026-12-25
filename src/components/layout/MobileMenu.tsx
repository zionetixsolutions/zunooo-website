"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PROGRAM_NAV_ITEMS } from "@/data/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  const [programsOpen, setProgramsOpen] = useState(
    pathname.startsWith("/programs")
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "International Exams", href: "/international-exams" },
    { label: "Teaching Methodology", href: "/teaching-methodology" },
    { label: "Course Fees", href: "/course-fees" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Backdrop */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#C6A66B]/35 backdrop-blur-xs"
          />

          {/* Slide-in Drawer */}
          <motion.nav
            initial={prefersReduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between overflow-y-auto border-l border-[#C6A66B] bg-[#F5F1E8] p-6 text-[#C6A66B]"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#C6A66B]/35 pb-4">
                <Link
                  href="/"
                  onClick={onClose}
                  className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]"
                >
                  <Image
                    src="/logo/zunooo-mark.svg"
                    alt="ZUNOOO Emblem"
                    width={36}
                    height={36}
                    className="h-9 w-9"
                  />
                  <span className="font-display text-xl font-bold tracking-[0.14em] text-[#C6A66B]">
                    ZUNOOO
                  </span>
                </Link>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C6A66B] bg-[#F5F1E8] text-lg font-medium text-[#C6A66B] transition-colors hover:bg-[#C6A66B] hover:text-[#F5F1E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]"
                >
                  ✕
                </button>
              </div>

              {/* Navigation Items */}
              <ul className="mt-6 space-y-1.5">
                {navLinks.slice(0, 2).map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? "bg-[#C6A66B] text-[#F5F1E8]"
                            : "text-[#C6A66B] hover:bg-[#C6A66B]/10"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}

                {/* Expandable Programs Section */}
                <li className="rounded-xl border border-[#C6A66B]/30 bg-[#C6A66B]/5">
                  <div className="flex items-center justify-between">
                    <Link
                      href="/programs"
                      onClick={onClose}
                      className={`flex-1 rounded-l-xl px-4 py-3 text-base font-medium transition-colors ${
                        pathname === "/programs"
                          ? "bg-[#C6A66B] text-[#F5F1E8]"
                          : "text-[#C6A66B] hover:bg-[#C6A66B]/10"
                      }`}
                    >
                      Programs
                    </Link>
                    <button
                      type="button"
                      onClick={() => setProgramsOpen((prev) => !prev)}
                      aria-expanded={programsOpen}
                      aria-label="Toggle five music programs list"
                      className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-r-xl border-l border-[#C6A66B]/25 text-[#C6A66B] hover:bg-[#C6A66B]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]"
                    >
                      <motion.span
                        animate={{ rotate: programsOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {programsOpen && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-1 overflow-hidden border-t border-[#C6A66B]/25 px-3 py-2"
                      >
                        {PROGRAM_NAV_ITEMS.map((prog) => {
                          const activeProg = pathname === prog.href;
                          return (
                            <li key={prog.href}>
                              <Link
                                href={prog.href}
                                onClick={onClose}
                                className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                                  activeProg
                                    ? "bg-[#C6A66B] text-[#F5F1E8]"
                                    : "text-[#C6A66B] hover:bg-[#C6A66B]/15"
                                }`}
                              >
                                {prog.label}
                              </Link>
                            </li>
                          );
                        })}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>

                {navLinks.slice(2).map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? "bg-[#C6A66B] text-[#F5F1E8]"
                            : "text-[#C6A66B] hover:bg-[#C6A66B]/10"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Sticky Demo CTA */}
            <div className="mt-8 border-t border-[#C6A66B]/30 pt-5">
              <Link
                href="/free-demo"
                onClick={onClose}
                className="flex w-full items-center justify-center rounded-full bg-[#C6A66B] px-6 py-3.5 text-center text-sm font-semibold tracking-wide text-[#F5F1E8] transition-transform active:scale-95"
              >
                Book a Free Demo Class
              </Link>
              <p className="mt-3 text-center text-xs text-[#C6A66B]">
                Piano • Guitar • Drums • Keyboard • Carnatic Vocal
              </p>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
