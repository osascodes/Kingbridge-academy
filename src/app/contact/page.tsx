import React from "react";
import type { Metadata } from "next";
import { Clock, Compass, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Kingsbridge Academy in Lekki Phase 1, Lagos by phone, email, WhatsApp, or visit our campus.",
};

export default function ContactPage() {
  return (
    <div className="bg-white text-[#101D3A]">
      <PageHeader
        eyebrow="Visit & Connect"
        title={
          <>
            We Welcome Your{" "}
            <span className="italic font-normal text-[#E2C686]">
              Visit &amp; Questions
            </span>
          </>
        }
        description="Whether you are relocating to Lagos, arranging a private campus tour, or seeking curriculum guidance, our campus office is delighted to assist."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Details + Designed Architectural Map Placeholder */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="rounded-[2rem] border border-[#E2E6EF] bg-[#F5F6F8] p-7 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E7D3E]">
                    Campus Directory
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-semibold text-[#101D3A]">
                    Kingsbridge Academy, Lekki
                  </h2>
                </div>

                <ul className="space-y-4 text-sm text-[#2D3952]">
                  <li className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-[#9E7D3E] shrink-0 mt-0.5" />
                    <span>{SCHOOL_INFO.address}</span>
                  </li>
                  <li className="flex items-center gap-3.5">
                    <Phone className="h-5 w-5 text-[#9E7D3E] shrink-0" />
                    <a
                      href="tel:+2348094765642"
                      className="font-medium hover:text-[#9E7D3E]"
                    >
                      {SCHOOL_INFO.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-3.5">
                    <Mail className="h-5 w-5 text-[#9E7D3E] shrink-0" />
                    <a
                      href={`mailto:${SCHOOL_INFO.email}`}
                      className="font-medium hover:text-[#9E7D3E] break-all"
                    >
                      {SCHOOL_INFO.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Clock className="h-5 w-5 text-[#9E7D3E] shrink-0 mt-0.5" />
                    <span>
                      Campus: {SCHOOL_INFO.hours}
                      <br />
                      Admissions: {SCHOOL_INFO.admissionsHours}
                    </span>
                  </li>
                </ul>

                <a
                  href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Kingsbridge%20Hall%20School%20Admissions%2C%20I%20would%20like%20to%20enquire%20about%20a%20campus%20tour.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#101D3A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#18294F]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D8B979]" />
                  <span>Chat With Admissions on WhatsApp</span>
                </a>
              </div>

              {/* Designed Location Schematic Placeholder (No broken iframe) */}
              <div className="relative overflow-hidden rounded-[2rem] bg-[#101D3A] p-7 text-white shadow-lg">
                <svg
                  viewBox="0 0 400 180"
                  className="w-full h-36 rounded-2xl bg-[#091226]/70 border border-white/10"
                  aria-label="Campus location map illustration for Lekki Phase 1, Lagos"
                >
                  {/* Stylized Lekki Lagoon & Admiralty Road Grid */}
                  <path
                    d="M0 32 Q120 55 240 28 T400 38"
                    stroke="#C6A15B"
                    strokeOpacity="0.35"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M25 110 L375 95"
                    stroke="#FFFFFF"
                    strokeOpacity="0.25"
                    strokeWidth="4"
                  />
                  <path
                    d="M190 40 L215 165"
                    stroke="#FFFFFF"
                    strokeOpacity="0.2"
                    strokeWidth="3"
                  />
                  <circle cx="204" cy="99" r="18" fill="#C6A15B" fillOpacity="0.25" />
                  <circle cx="204" cy="99" r="7" fill="#C6A15B" />
                  <text
                    x="220"
                    y="92"
                    fill="#E2C686"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="sans-serif"
                  >
                    Kingsbridge Academy Campus
                  </text>
                  <text
                    x="220"
                    y="108"
                    fill="#FFFFFF"
                    fillOpacity="0.7"
                    fontSize="9"
                    fontFamily="sans-serif"
                  >
                    Admiralty Way Ext., Lekki Phase 1
                  </text>
                </svg>
                <div className="mt-4 flex items-center justify-between text-xs text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="h-4 w-4 text-[#C6A15B]" />
                    6°26&apos;42&quot;N · 3°28&apos;54&quot;E
                  </span>
                  <span>8 mins from Ikoyi Link Bridge</span>
                </div>
              </div>
            </Reveal>

            {/* Right Contact Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

