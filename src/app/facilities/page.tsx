import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield, Sparkles } from "lucide-react";
import { FACILITIES } from "@/data/schoolData";
import { PageHeader } from "@/components/ui/PageHeader";
import { CurvedDivider } from "@/components/ui/CurvedDivider";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Campus & Facilities",
  description:
    "Explore Kingsbridge Academy's sunlit classrooms, double-height library, specialist science laboratories, ICT robotics hub, sports grounds, and dining refectory in Lekki, Lagos.",
};

function getMaskClasses(aspect: string) {
  switch (aspect) {
    case "tall":
      return "rounded-t-[10rem] rounded-b-[2rem] aspect-[4/5]";
    case "oval":
      return "rounded-[4.5rem] aspect-[4/3]";
    case "circle":
      return "rounded-full aspect-square max-w-md mx-auto";
    default:
      return "rounded-tr-[5rem] rounded-bl-[5rem] rounded-tl-3xl rounded-br-3xl aspect-[16/10]";
  }
}

export default function FacilitiesPage() {
  return (
    <div className="bg-white text-[#101D3A]">
      <PageHeader
        eyebrow="Purpose-Built Learning Sanctuary"
        title={
          <>
            Architecture That Quietly{" "}
            <span className="italic font-normal text-[#E2C686]">
              Elevates Focus
            </span>
          </>
        }
        description="Set across landscaped grounds in Lekki Phase 1, every classroom, laboratory, studio, and courtyard is thoughtfully crafted for calm inquiry, safety, and vitality."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Facilities" }]}
      />

      {/* Editorial Alternating Magazine Showcase (No Repetitive Uniform Card Grid) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-20 sm:space-y-28">
          {FACILITIES.map((facility, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={facility.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <Reveal
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                >
                  <div className="relative">
                    <div
                      className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-[#F5F6F8] -z-10"
                      aria-hidden="true"
                    />
                    <div
                      className={`relative w-full overflow-hidden border-4 border-white shadow-xl ${getMaskClasses(
                        facility.aspect
                      )}`}
                    >
                      <Image
                        src={facility.image}
                        alt={facility.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </Reveal>

                <Reveal
                  delay={0.1}
                  className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9E7D3E]">
                    <span>0{idx + 1}</span>
                    <span>·</span>
                    <span>{facility.category}</span>
                  </span>
                  <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                    {facility.title}
                  </h2>
                  <p className="mt-2 font-display text-xl italic text-[#9E7D3E]">
                    {facility.tagline}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                    {facility.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-[#ECEEF3] pt-5">
                    {facility.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#2D3952]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#C6A15B] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      <CurvedDivider variant="champagne-crest" fillColor="#101D3A" />

      {/* Campus Safeguarding & Environment Band */}
      <section className="bg-[#101D3A] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B979]">
                <Shield className="h-4 w-4" />
                <span>Campus Security, Power &amp; Environmental Stewardship</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold">
                Uninterrupted learning in a solar-assisted, access-controlled campus.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                Biometric gate access, 24-hour perimeter security, hybrid solar-inverter
                power ensuring quiet climate-controlled classrooms, and filtered drinking
                stations across every corridor.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-7 py-3.5 text-sm font-semibold text-[#091226] hover:bg-[#D8B979]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Schedule a Campus Tour</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

