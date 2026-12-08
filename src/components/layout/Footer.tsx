import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { BrandLockup } from "@/components/brand/IrokoCrest";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: (
      <path
        d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm10.5 3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    path: (
      <path
        d="M6.5 8.5v9H3.8v-9h2.7ZM5.15 4.2a1.55 1.55 0 1 1 0 3.1 1.55 1.55 0 0 1 0-3.1Zm5.15 4.3v1.25h.05c.4-.72 1.35-1.48 2.75-1.48 2.9 0 3.45 1.9 3.45 4.38v4.85h-2.7v-4.3c0-1.02-.02-2.34-1.42-2.34-1.43 0-1.65 1.12-1.65 2.27v4.37h-2.7v-9h2.22Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    path: (
      <path
        d="M14 13.5h2.3l.9-3.6H14V8.1c0-.95.46-1.85 1.95-1.85h1.5V3.18A19 19 0 0 0 14.8 3c-2.7 0-4.46 1.64-4.46 4.6v2.3H7.5v3.6h2.84V22H14v-8.5Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    path: (
      <path
        d="M21.5 7.2a2.7 2.7 0 0 0-1.9-1.9C17.9 4.8 12 4.8 12 4.8s-5.9 0-7.6.5a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .5 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.5-4.8ZM10 15V9l5.2 3L10 15Z"
        fill="currentColor"
      />
    ),
  },
];

export function Footer() {
  return (
    <footer className="relative bg-[#101D3A] text-white overflow-hidden">
      {/* Subtle decorative gold arc in top corner */}
      <div
        className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full border border-[#C6A15B]/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full border border-[#C6A15B]/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* School Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <BrandLockup variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              Rooted in Character, Reaching the World. Iroko Hall School is an
              independent co-educational Nursery, Primary, and Secondary institution in
              Lekki Phase 1, Lagos, nurturing confident scholars of integrity.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#101D3A]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                    {social.path}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B979] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                { href: "/about", label: "About Us" },
                { href: "/admissions", label: "Admissions" },
                { href: "/facilities", label: "Campus & Facilities" },
                { href: "/student-life", label: "Student Life" },
                { href: "/gallery", label: "Photo Gallery" },
                { href: "/news", label: "News & Events" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#D8B979]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Programmes */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B979] mb-4">
              Academic Pathways
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/academics" className="hover:text-[#D8B979] transition-colors">
                  Academic Overview
                </Link>
              </li>
              <li>
                <Link href="/nursery" className="hover:text-[#D8B979] transition-colors">
                  Nursery &amp; Early Years (18m – 5 yrs)
                </Link>
              </li>
              <li>
                <Link href="/primary" className="hover:text-[#D8B979] transition-colors">
                  Primary School (Years 1 – 6)
                </Link>
              </li>
              <li>
                <Link href="/secondary" className="hover:text-[#D8B979] transition-colors">
                  Secondary College (JSS 1 – SSS 3)
                </Link>
              </li>
            </ul>
            <div className="mt-6 rounded-2xl border border-[#C6A15B]/25 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[#D8B979] font-semibold">
                2026/2027 Intake
              </p>
              <p className="mt-1 text-xs text-white/75">
                Entrance assessment &amp; campus tours open for Nursery, Primary, and JSS 1.
              </p>
              <Link
                href="/admissions"
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#D8B979] hover:text-white"
              >
                Begin Enquiry <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B979] mb-4">
              Contact &amp; Campus
            </h3>
            <ul className="space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#C6A15B] shrink-0 mt-1" />
                <span>
                  14 Admiralty Way Extension,
                  <br />
                  Lekki Phase 1, Lagos, Nigeria
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#C6A15B] shrink-0" />
                <a href="tel:+2348094765642" className="hover:text-[#D8B979]">
                  +234 (0) 809 476 5642
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#C6A15B] shrink-0" />
                <a
                  href="mailto:admissions@irokohallschool.edu.ng"
                  className="hover:text-[#D8B979] break-all"
                >
                  admissions@irokohallschool.edu.ng
                </a>
              </li>
            </ul>
            <div className="mt-5 text-xs text-white/60">
              <p>School Hours: Mon – Fri · 7:30 AM – 3:30 PM</p>
              <p className="mt-1">Admissions Office: Mon – Sat · 8:30 AM – 4:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © 2026 Iroko Hall School, Lagos. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/admissions" className="hover:text-white transition-colors">
              Admissions Policy
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              Safeguarding &amp; Ethos
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Campus Directions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
