"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, MapPin, Phone, Music2 } from "lucide-react";
import { FOOTER_QUICK_LINKS, PROGRAM_NAV_ITEMS } from "@/data/navigation";
import { Button } from "@/components/common/Button";

export function Footer() {
  const prefersReduced = useReducedMotion();

  return (
    <footer className="border-t-2 border-[#922BFF]/30 bg-gradient-to-br from-[#EEF2FF] via-[#F4EEFF] to-[#FCEEFF] text-[#1A3B7A]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087BFF]"
            >
              <motion.div
                whileHover={prefersReduced ? undefined : { rotate: 6, scale: 1.05 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#922BFF]/50 bg-white shadow-sm"
              >
                <Image
                  src="/logo/zunooo-mark.svg"
                  alt="ZUNOOO Emblem"
                  width={38}
                  height={38}
                  className="h-9 w-9"
                />
              </motion.div>
              <div>
                <span className="font-display block bg-gradient-to-r from-[#087BFF] via-[#922BFF] to-[#E000D8] bg-clip-text text-2xl font-bold tracking-[0.16em] text-transparent">
                  ZUNOOO
                </span>
                <span className="block text-[11px] font-semibold tracking-[0.2em] text-[#922BFF] uppercase">
                  Music Education
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-[#1A3B7A]">
              Structured, expressive music education for children, teenagers, and
              adults across Piano, Guitar, Drums, Keyboard, and Carnatic Vocal.
            </p>

            <div className="pt-2">
              <Button href="/free-demo" variant="primary" size="sm" showArrow>
                Book a Free Demo
              </Button>
            </div>
          </div>

          {/* Main Navigation */}
          <div>
            <h2 className="font-display text-lg font-semibold text-[#087BFF]">
              Explore ZUNOOO
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block text-[#1A3B7A] transition-all duration-200 hover:translate-x-1 hover:text-[#922BFF] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087BFF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Five Programs */}
          <div>
            <h2 className="font-display text-lg font-semibold text-[#922BFF]">
              Programs
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PROGRAM_NAV_ITEMS.map((prog) => (
                <li key={prog.href}>
                  <Link
                    href={prog.href}
                    className="inline-flex items-center gap-2 text-[#1A3B7A] transition-all duration-200 hover:translate-x-1 hover:text-[#087BFF] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#922BFF]"
                  >
                    <Music2 className="h-3.5 w-3.5 shrink-0 text-[#E000D8]" aria-hidden="true" />
                    <span>{prog.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Approved Contact Details & Social */}
          <div>
            <h2 className="font-display text-lg font-semibold text-[#087BFF]">
              Contact & Enquiries
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#1A3B7A]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#922BFF]" aria-hidden="true" />
                <span>
                  Enquiry Desk:{" "}
                  <Link
                    href="/contact"
                    className="font-medium text-[#087BFF] underline hover:text-[#E000D8]"
                  >
                    Send an Enquiry Online
                  </Link>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#922BFF]" aria-hidden="true" />
                <span>
                  +91 80085 39257
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E000D8]" aria-hidden="true" />
                <span>
                  Rajahmundry, Andhra Pradesh, India
                </span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {["YouTube", "Instagram", "Facebook"].map((network) => (
                <Link
                  key={network}
                  href="/contact"
                  className="rounded-full border border-[#922BFF]/45 bg-white px-3.5 py-1.5 text-xs font-medium text-[#922BFF] transition-colors hover:border-[#E000D8] hover:bg-gradient-to-r hover:from-[#922BFF] hover:to-[#E000D8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#922BFF]"
                >
                  {network}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#922BFF]/20 pt-6 text-xs text-[#1A3B7A] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} ZUNOOO Music Education. All rights
            reserved.
          </p>
          <p className="font-medium text-[#922BFF]">
            Public informational &amp; demo enquiry platform • Electric Blue, Neon Purple &amp; Magenta
          </p>
        </div>
      </div>
    </footer>
  );
}
