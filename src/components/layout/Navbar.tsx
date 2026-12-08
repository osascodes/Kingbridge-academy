"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  BookOpen,
  GraduationCap,
  Sparkles,
  Compass,
  ArrowRight,
  Phone,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandLockup } from "@/components/brand/IrokoCrest";

const ACADEMICS_LINKS = [
  {
    href: "/academics",
    label: "Academic Overview",
    desc: "Our holistic British-Nigerian curriculum philosophy",
    icon: Compass,
  },
  {
    href: "/nursery",
    label: "Nursery & Early Years",
    desc: "Ages 18 months – 5 years · Play-led discovery",
    icon: Sparkles,
  },
  {
    href: "/primary",
    label: "Primary School",
    desc: "Years 1 – 6 · Foundational literacy, STEM & character",
    icon: BookOpen,
  },
  {
    href: "/secondary",
    label: "Secondary College",
    desc: "JSS 1 – SSS 3 · IGCSE, WAEC & global university pathways",
    icon: GraduationCap,
  },
];

const PRIMARY_NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/facilities", label: "Facilities" },
  { href: "/student-life", label: "Student Life" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News & Events" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [academicsOpenPath, setAcademicsOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileAcademicsOpen, setMobileAcademicsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const academicsOpen = academicsOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  const setAcademicsOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setAcademicsOpenPath((prevPath) => {
      const currentlyOpen = prevPath === pathname;
      const next = typeof open === "function" ? open(currentlyOpen) : open;
      return next ? pathname : null;
    });
  };

  const setMobileOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prevPath) => {
      const currentlyOpen = prevPath === pathname;
      const next = typeof open === "function" ? open(currentlyOpen) : open;
      return next ? pathname : null;
    });
  };

  const isAcademicRoute = ["/academics", "/nursery", "/primary", "/secondary"].includes(
    pathname
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setAcademicsOpenPath(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAcademicsOpenPath(null);
        setMobileOpenPath(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Subtle Top Announcement / Contact Strip */}
      <div className="hidden lg:block bg-[#101D3A] text-white/90 border-b border-[#C6A15B]/25">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs tracking-wide">
          <div className="flex items-center gap-6">
            <span className="text-[#D8B979] font-medium">
              Admissions Open · 2026/2027 Academic Session
            </span>
            <span className="text-white/40">|</span>
            <span>Lekki Phase 1, Lagos · Nursery, Primary &amp; Secondary</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="tel:+2348004765642"
              className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#D8B979] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#C6A15B]" />
              +234 (0) 809 476 5642
            </a>
            <Link
              href="/admissions"
              className="text-[#D8B979] hover:text-white transition-colors font-medium"
            >
              Book a Campus Tour →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E2E6EF]"
            : "bg-white border-b border-[#ECEEF3]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3.5">
          <Link
            href="/"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B] rounded-md"
          >
            <BrandLockup variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-1">
            <Link
              href="/"
              className={`px-3 py-2 text-sm font-medium rounded-full transition-colors ${
                pathname === "/"
                  ? "text-[#101D3A] bg-[#F5F6F8]"
                  : "text-[#2D3952] hover:text-[#101D3A] hover:bg-[#F5F6F8]/70"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`px-3 py-2 text-sm font-medium rounded-full transition-colors ${
                pathname === "/about"
                  ? "text-[#101D3A] bg-[#F5F6F8]"
                  : "text-[#2D3952] hover:text-[#101D3A] hover:bg-[#F5F6F8]/70"
              }`}
            >
              About Us
            </Link>

            {/* Academics Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setAcademicsOpen(true)}
              onMouseLeave={() => setAcademicsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={academicsOpen}
                aria-haspopup="true"
                onClick={() => setAcademicsOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-full transition-colors ${
                  isAcademicRoute
                    ? "text-[#101D3A] bg-[#F5F6F8]"
                    : "text-[#2D3952] hover:text-[#101D3A] hover:bg-[#F5F6F8]/70"
                }`}
              >
                <span>Academics</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#9E7D3E] transition-transform duration-200 ${
                    academicsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {academicsOpen && (
                  <motion.div
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full pt-2 w-[360px]"
                  >
                    <div className="rounded-2xl border border-[#E2E6EF] bg-white p-3 shadow-xl shadow-[#101D3A]/10">
                      <div className="mb-2 px-3 pt-1 pb-2 border-b border-[#F0F2F6]">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7D3E]">
                          Academic Pathways
                        </p>
                      </div>
                      <div className="space-y-1">
                        {ACADEMICS_LINKS.map((item) => {
                          const Icon = item.icon;
                          const active = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              className={`group flex items-start gap-3 rounded-xl p-2.5 transition-colors ${
                                active
                                  ? "bg-[#101D3A] text-white"
                                  : "hover:bg-[#F5F6F8] text-[#101D3A]"
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                  active
                                    ? "bg-[#C6A15B] text-[#101D3A]"
                                    : "bg-[#F5F6F8] text-[#101D3A] group-hover:bg-[#101D3A] group-hover:text-[#D8B979]"
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold">
                                  {item.label}
                                </span>
                                <span
                                  className={`block text-xs mt-0.5 ${
                                    active ? "text-white/80" : "text-[#5B667E]"
                                  }`}
                                >
                                  {item.desc}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {PRIMARY_NAV.slice(2).map((item) => {
              const active =
                item.href === "/news"
                  ? pathname.startsWith("/news")
                  : pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium rounded-full transition-colors ${
                    active
                      ? "text-[#101D3A] bg-[#F5F6F8]"
                      : "text-[#2D3952] hover:text-[#101D3A] hover:bg-[#F5F6F8]/70"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/admissions"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#101D3A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#18294F] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
            >
              <span>Admissions</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C6A15B] text-[#101D3A]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DDE1EA] bg-white text-[#101D3A] transition-colors hover:bg-[#F5F6F8]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden fixed inset-x-0 top-[74px] bottom-0 z-50 overflow-y-auto bg-white border-t border-[#ECEEF3] px-5 py-6"
          >
            <div className="mx-auto max-w-lg space-y-2">
              <Link
                href="/"
                className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-base font-medium ${
                  pathname === "/"
                    ? "bg-[#101D3A] text-white"
                    : "text-[#101D3A] hover:bg-[#F5F6F8]"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-base font-medium ${
                  pathname === "/about"
                    ? "bg-[#101D3A] text-white"
                    : "text-[#101D3A] hover:bg-[#F5F6F8]"
                }`}
              >
                About Us
              </Link>

              {/* Expandable Academics Group */}
              <div className="rounded-xl border border-[#ECEEF3] bg-[#F5F6F8]/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileAcademicsOpen((prev) => !prev)}
                  aria-expanded={mobileAcademicsOpen}
                  className="flex min-h-[48px] w-full items-center justify-between px-4 text-base font-medium text-[#101D3A]"
                >
                  <span>Academics</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#9E7D3E] transition-transform ${
                      mobileAcademicsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAcademicsOpen && (
                  <div className="border-t border-[#E6E9F0] bg-white px-3 py-2 space-y-1">
                    {ACADEMICS_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium ${
                          pathname === sub.href
                            ? "bg-[#101D3A] text-white"
                            : "text-[#2D3952] hover:bg-[#F5F6F8]"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {PRIMARY_NAV.slice(2).map((item) => {
                const active =
                  item.href === "/news"
                    ? pathname.startsWith("/news")
                    : pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-base font-medium ${
                      active
                        ? "bg-[#101D3A] text-white"
                        : "text-[#101D3A] hover:bg-[#F5F6F8]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-[#ECEEF3]">
                <Link
                  href="/admissions"
                  className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#101D3A] px-6 text-base font-semibold text-white"
                >
                  <span>Apply / Admissions Enquiry</span>
                  <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
                </Link>
                <p className="mt-4 text-center text-xs text-[#5B667E]">
                  14 Admiralty Way Extension, Lekki Phase 1, Lagos · +234 (0) 809 476 5642
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

