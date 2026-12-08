import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Music, Palette, Sun } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { CurvedDivider } from "@/components/ui/CurvedDivider";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Nursery & Early Years",
  description:
    "Early childhood development, Montessori tactile play, phonics, and warm pastoral care at Kingsbridge Academy Nursery School in Lagos.",
};

const EARLY_LEARNING_AREAS = [
  {
    icon: Sun,
    title: "Communication, Phonics & Language",
    detail:
      "Daily storytelling circles, Jolly Phonics sound discovery, rhymes, and unhurried conversation build joyful vocabulary and early reading confidence.",
  },
  {
    icon: Palette,
    title: "Montessori Sensorial & Creative Arts",
    detail:
      "Natural wooden apparatus, clay sculpting, finger painting, and botanical garden walks refine fine-motor control and tactile curiosity.",
  },
  {
    icon: Music,
    title: "Rhythm, Movement & Outdoor Play",
    detail:
      "Shaded soft-surface play courtyards, balance circuits, singing games, and gentle yoga nurture coordination and happy energy.",
  },
  {
    icon: Heart,
    title: "Personal, Social & Emotional Warmth",
    detail:
      "Dedicated key-person ratios (1:5 in Creche, 1:7 in Nursery & Reception) ensure every toddler feels deeply cherished, safe, and heard.",
  },
];

const DAILY_RHYTHM = [
  { time: "7:45 AM", activity: "Warm Welcome & Free-Flow Sensory Table" },
  { time: "8:30 AM", activity: "Morning Circle, Weather, Songs & Phonics" },
  { time: "9:45 AM", activity: "Fruit Snack & Shaded Courtyard Play" },
  { time: "10:30 AM", activity: "Montessori Numeracy, Story & Art Atelier" },
  { time: "12:15 PM", activity: "Nutritious Warm Lunch & Quiet Rest Time" },
  { time: "1:30 PM", activity: "Music, Water/Sand Exploration & Home Prep" },
];

export default function NurseryPage() {
  return (
    <div className="bg-white text-[#101D3A]">
      <PageHeader
        eyebrow="Early Years Sanctuary · 18 Months – 5 Years"
        title={
          <>
            Nursery &amp;{" "}
            <span className="italic font-normal text-[#9E7D3E]">
              Early Years
            </span>
          </>
        }
        description="A calm, sunlit Montessori-enriched haven where young children fall in love with learning through purposeful play, music, gentle routines, and nurturing educators."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Academics", href: "/academics" },
          { label: "Nursery" },
        ]}
        tone="alabaster"
      />

      {/* Feature Editorial Split */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[3rem] border-4 border-[#F5F6F8] shadow-xl">
                  <Image
                    src="/images/nursery-learning.jpg"
                    alt="Nigerian nursery pupils enjoying wooden Montessori learning with their teacher"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 rounded-2xl bg-[#101D3A] px-6 py-4 text-white flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#D8B979]">
                      Class Groups
                    </p>
                    <p className="text-sm font-medium mt-0.5">
                      Creche · Playgroup · Nursery 1 · Nursery 2 · Reception
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Learning Through Purposeful Play
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                Child-sized architecture, unhurried wonder.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                Our Nursery Wing is physically separated for security and calm, featuring
                low timber furnishings, natural daylight, indoor botanicals, and direct
                access to shaded outdoor discovery gardens.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                Guided by the British Early Years Foundation Stage (EYFS) and AMI
                Montessori principles, children develop independence—pouring, sorting,
                counting, sharing kindly, and expressing themselves clearly—long before
                formal Primary schooling begins.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 rounded-full bg-[#101D3A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#18294F]"
                >
                  <span>Book a Nursery Visit</span>
                  <ArrowRight className="h-4 w-4 text-[#D8B979]" />
                </Link>
                <Link
                  href="/primary"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DDE1EA] px-6 py-3.5 text-sm font-semibold text-[#101D3A] hover:bg-[#F5F6F8]"
                >
                  <span>Next Stage: Primary School</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CurvedDivider variant="gentle-arc" fillColor="#F5F6F8" />

      {/* Early Learning Areas & Daily Rhythm */}
      <section className="bg-[#F5F6F8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                  Seven Pillars of EYFS Growth
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                  How young minds flourish here
                </h2>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                {EARLY_LEARNING_AREAS.map((area, idx) => {
                  const Icon = area.icon;
                  return (
                    <Reveal key={area.title} delay={idx * 0.08}>
                      <div className="h-full rounded-3xl border border-[#E2E6EF] bg-white p-6">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#101D3A] text-[#D8B979]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="mt-4 font-display text-xl font-semibold text-[#101D3A]">
                          {area.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#5B667E]">
                          {area.detail}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            {/* Daily Rhythm Card */}
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="rounded-[2.25rem] bg-[#101D3A] p-7 sm:p-9 text-white h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B979]">
                  A Gentle Daily Rhythm
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold">
                  Typical Nursery Morning
                </h3>
                <div className="mt-6 space-y-4">
                  {DAILY_RHYTHM.map((slot) => (
                    <div
                      key={slot.time}
                      className="flex items-start gap-4 border-b border-white/10 pb-3.5 last:border-none"
                    >
                      <span className="w-20 shrink-0 text-xs font-semibold text-[#D8B979] pt-0.5">
                        {slot.time}
                      </span>
                      <span className="text-sm text-white/85">{slot.activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

