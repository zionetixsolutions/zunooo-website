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
    <footer className="border-t border-[#F5F1E8]/30 bg-[#C6A66B] text-[#F5F1E8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
            >
              <motion.div
                whileHover={prefersReduced ? undefined : { rotate: 6, scale: 1.05 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5F1E8] bg-[#F5F1E8]"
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
                <span className="font-display block text-2xl font-bold tracking-[0.16em] text-[#F5F1E8]">
                  ZUNOOO
                </span>
                <span className="block text-[11px] tracking-[0.2em] text-[#F5F1E8] uppercase">
                  Music Education
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-[#F5F1E8]">
              Structured, expressive music education for children, teenagers, and
              adults across Piano, Guitar, Drums, Keyboard, and Carnatic Vocal.
            </p>

            <div className="pt-2">
              <Button href="/free-demo" variant="inverse" size="sm" showArrow>
                Book a Free Demo
              </Button>
            </div>
          </div>

          {/* Main Navigation */}
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F5F1E8]">
              Explore ZUNOOO
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block text-[#F5F1E8] transition-transform duration-200 hover:translate-x-1 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Five Master Programs */}
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F5F1E8]">
              Master Programs
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PROGRAM_NAV_ITEMS.map((prog) => (
                <li key={prog.href}>
                  <Link
                    href={prog.href}
                    className="inline-flex items-center gap-2 text-[#F5F1E8] transition-transform duration-200 hover:translate-x-1 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
                  >
                    <Music2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{prog.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Approved Contact Details & Social */}
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F5F1E8]">
              Contact & Enquiries
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#F5F1E8]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Enquiry Desk:{" "}
                  <Link
                    href="/contact"
                    className="underline hover:opacity-85"
                  >
                    Send an Enquiry Online
                  </Link>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  +91 80085 39257
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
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
                  className="rounded-full border border-[#F5F1E8]/60 px-3.5 py-1.5 text-xs font-medium text-[#F5F1E8] transition-colors hover:bg-[#F5F1E8] hover:text-[#C6A66B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
                >
                  {network}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F5F1E8]/35 pt-6 text-xs text-[#F5F1E8] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} ZUNOOO Music Education. All rights
            reserved.
          </p>
          <p>
            Public informational &amp; demo enquiry platform • Warm Gold &amp;
            Ivory Identity
          </p>
        </div>
      </div>
    </footer>
  );
}
