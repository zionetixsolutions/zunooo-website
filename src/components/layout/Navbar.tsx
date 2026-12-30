"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { MAIN_NAV_ITEMS, PROGRAM_NAV_ITEMS } from "@/data/navigation";
import { Button } from "@/components/common/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navbarVisible, setNavbarVisible] = useState(true);
  const lastScrollY = useRef(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  const onScroll = () => {
    const currentScrollY = window.scrollY;
    const previousScrollY = lastScrollY.current;

    setScrolled(currentScrollY > 12);

    // Always show navbar at the top
    if (currentScrollY <= 12) {
      setNavbarVisible(true);
    }
    // Keep navbar visible while menus are open
    else if (mobileOpen || dropdownOpen) {
      setNavbarVisible(true);
    }
    // Scrolling down: hide navbar
    else if (currentScrollY > previousScrollY + 5) {
      setNavbarVisible(false);
    }

    // Scrolling up: show navbar
   else if (currentScrollY < previousScrollY - 5) {
    setNavbarVisible(true);
   }

    lastScrollY.current = currentScrollY;
  };

  lastScrollY.current = window.scrollY;

  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    window.removeEventListener("scroll", onScroll);
  };
}, [mobileOpen, dropdownOpen]);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header
          className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ease-in-out ${
          navbarVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
          } ${
          scrolled
          ? "border-[#922BFF]/40 bg-[#F4F6FF]/95 backdrop-blur-md shadow-[0_6px_24px_-12px_rgba(146,43,255,0.28)]"
          : "border-[#087BFF]/25 bg-[#F4F6FF]"
          }`}
          >
        <div className="mx-auto flex max-w-7x2 items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* ZUNOOO Logo Left */}
<Link
  href="/"
  className="group flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#922BFF]"
>
  <motion.div
    whileHover={
      prefersReduced ? undefined : { rotate: [-4, 4, 0], scale: 1.06 }
    }
    transition={{ duration: 0.4 }}
    className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-[#922BFF]/40 sm:h-10 sm:w-10"
  >
    <Image
      src="/logo/logo-optimized.webp"
      alt="ZUNOOO Music Academy"
      fill
      priority
      sizes="64px"
      className="rounded-full object-cover"
    />
  </motion.div>

  <div className="flex flex-col">
    <span className="font-display bg-gradient-to-r from-[#087BFF] via-[#922BFF] to-[#E000D8] bg-clip-text text-xl leading-none font-bold tracking-[0.16em] text-transparent sm:text-2xl">
      ZUNOOO
    </span>
    <span className="text-[10px] font-medium tracking-[0.22em] text-[#922BFF] uppercase">
      Institute of Music & Audio Technology
    </span>
  </div>
</Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-2.5 lg:flex xl:gap-4"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const isPrograms = Boolean(item.hasDropdown);
              const isActive = isPrograms
                ? pathname.startsWith("/programs")
                : pathname === item.href;

              if (isPrograms) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative flex items-center pb-2 -mb-2"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <div className="relative flex items-center gap-0.5">
                      <Link
                        href={item.href}
                        className={`relative px-1.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors xl:px-2 xl:text-sm ${
                          isActive
                            ? "font-semibold text-[#922BFF]"
                            : "text-[#1A3B7A] hover:text-[#922BFF]"
                        } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087BFF]`}
                      >
                        {item.label}
                        {isActive && (
                          <motion.span
                            layoutId="nav-active-underline"
                            className="absolute right-1.5 bottom-0.5 left-1.5 h-0.5 rounded-full bg-gradient-to-r from-[#087BFF] via-[#922BFF] to-[#E000D8]"
                          />
                        )}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={dropdownOpen}
                        aria-haspopup="true"
                        aria-label="Toggle Programs submenu"
                        onClick={() => setDropdownOpen(true)}
                        className="cursor-pointer rounded-md p-1 text-[#922BFF] hover:bg-[#922BFF]/10 hover:text-[#E000D8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#922BFF]"
                      >
                        <motion.span
                          animate={{ rotate: dropdownOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="block"
                        >
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </motion.span>
                      </button>
                    </div>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={
                            prefersReduced
                              ? false
                              : { opacity: 0, y: 8, scale: 0.98 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                         className="absolute top-full left-0 z-50 w-72 overflow-hidden rounded-2xl border border-[#922BFF]/40 bg-white p-2 shadow-[0_14px_34px_-12px_rgba(146,43,255,0.32)]">
                          <Link
                            href="/programs"
                            className="mb-1.5 block rounded-xl border border-[#922BFF]/25 bg-gradient-to-r from-[#087BFF]/10 to-[#922BFF]/10 px-3.5 py-2.5 text-xs font-semibold tracking-wider text-[#922BFF] uppercase transition-colors hover:from-[#087BFF] hover:to-[#922BFF] hover:text-white"
                          >
                            View All Five Programs →
                          </Link>
                          <ul className="space-y-1">
                            {PROGRAM_NAV_ITEMS.map((prog) => {
                              const progActive = pathname === prog.href;
                              return (
                                <li key={prog.href}>
                                  <Link
                                    href={prog.href}
                                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                                      progActive
                                        ? "bg-gradient-to-r from-[#087BFF] to-[#922BFF] text-white"
                                        : "text-[#1A3B7A] hover:translate-x-1 hover:bg-[#922BFF]/10 hover:text-[#922BFF]"
                                    }`}
                                  >
                                    {prog.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-1.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors xl:px-2 xl:text-sm ${
                    isActive
                      ? "font-semibold text-[#922BFF]"
                      : "text-[#1A3B7A] hover:text-[#087BFF]"
                  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087BFF]`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-1.5 bottom-0.5 left-1.5 h-0.5 rounded-full bg-gradient-to-r from-[#087BFF] via-[#922BFF] to-[#E000D8]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA & Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <Button
                href="/free-demo"
                variant="primary"
                size="sm"
                showArrow
                className="whitespace-nowrap"
              >
                Book a Free Demo
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#922BFF]/60 bg-white text-[#922BFF] transition-colors hover:bg-gradient-to-r hover:from-[#087BFF] hover:to-[#922BFF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#922BFF] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
