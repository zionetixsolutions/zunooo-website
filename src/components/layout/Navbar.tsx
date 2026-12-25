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
          ? "border-[#C6A66B] bg-[#F5F1E8]/95 backdrop-blur-md"
          : "border-[#C6A66B]/40 bg-[#F5F1E8]"
          }`}
          >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* ZUNOOO Logo Left */}
<Link
  href="/"
  className="group flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]"
>
  <motion.div
    whileHover={
      prefersReduced ? undefined : { rotate: [-4, 4, 0], scale: 1.06 }
    }
    transition={{ duration: 0.4 }}
    className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full sm:h-16 sm:w-16"
  >
    <Image
      src="/logo/logo.jpeg"
      alt="ZUNOOO Music Academy"
      fill
      priority
      sizes="64px"
      className="rounded-full object-cover"
    />
  </motion.div>

  <div className="flex flex-col">
    <span className="font-display text-xl leading-none font-bold tracking-[0.16em] text-[#C6A66B] sm:text-2xl">
      ZUNOOO
    </span>
    <span className="text-[10px] font-medium tracking-[0.22em] text-[#C6A66B] uppercase">
      Music Academy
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
                    className="relative flex items-center"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <div className="relative flex items-center gap-0.5">
                      <Link
                        href={item.href}
                        className={`relative px-1.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors xl:px-2 xl:text-sm ${
                          isActive
                            ? "font-semibold text-[#C6A66B]"
                            : "text-[#C6A66B] hover:opacity-80"
                        } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]`}
                      >
                        {item.label}
                        {isActive && (
                          <motion.span
                            layoutId="nav-active-underline"
                            className="absolute right-1.5 bottom-0.5 left-1.5 h-0.5 rounded-full bg-[#C6A66B]"
                          />
                        )}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={dropdownOpen}
                        aria-haspopup="true"
                        aria-label="Toggle Programs submenu"
                        onClick={() => setDropdownOpen((o) => !o)}
                        className="cursor-pointer rounded-md p-1 text-[#C6A66B] hover:bg-[#C6A66B]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]"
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
                          className="absolute top-full left-0 z-50 mt-1.5 w-72 overflow-hidden rounded-2xl border border-[#C6A66B] bg-[#F5F1E8] p-2 shadow-[0_14px_34px_-12px_rgba(198,166,107,0.45)]"
                        >
                          <Link
                            href="/programs"
                            className="mb-1.5 block rounded-xl border border-[#C6A66B]/30 bg-[#C6A66B]/10 px-3.5 py-2.5 text-xs font-semibold tracking-wider text-[#C6A66B] uppercase transition-colors hover:bg-[#C6A66B] hover:text-[#F5F1E8]"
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
                                        ? "bg-[#C6A66B] text-[#F5F1E8]"
                                        : "text-[#C6A66B] hover:translate-x-1 hover:bg-[#C6A66B]/12"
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
                      ? "font-semibold text-[#C6A66B]"
                      : "text-[#C6A66B] hover:opacity-80"
                  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-1.5 bottom-0.5 left-1.5 h-0.5 rounded-full bg-[#C6A66B]"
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
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C6A66B] bg-[#F5F1E8] text-[#C6A66B] transition-colors hover:bg-[#C6A66B] hover:text-[#F5F1E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B] lg:hidden"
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
