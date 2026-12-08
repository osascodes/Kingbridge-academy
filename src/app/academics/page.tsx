import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Globe2, Microscope } from "lucide-react";
import { ACADEMIC_LEVELS } from "@/data/schoolData";
import { PageHeader } from "@/components/ui/PageHeader";
import { CurvedDivider } from "@/components/ui/CurvedDivider";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore Kingsbridge Academy's integrated British-Nigerian curriculum across Nursery, Primary, and Secondary divisions.",
};

const ACADEMIC_PILLARS = [
  {
    icon: BookOpen,
    title: "Dual-Curriculum Fluency",
    description:
      "Seamless synthesis of the English National Curriculum / Cambridge frameworks with Nigerian Educational Research & Development Council (NERDC) heritage, civic, and language standards.",
  },
  {
    icon: Microscope,
    title: "Inquiry Before Memorisation",
    description:
      "Students test hypotheses in laboratories, defend essays in seminar circles, and apply mathematical reasoning to authentic real-world problems.",
  },
  {
    icon: Globe2,
    title: "Global Benchmarks & Pathways",
    description:
      "External checkpoints at Year 6, JSS 3 (BECE & Cambridge Checkpoint), and SSS 2–3 (IGCSE & WASSCE) ensure transparent readiness for universities worldwide.",
  },
];

export default function AcademicsPage() {
  return (
    <div className="bg-white text-[#101D3A]">
      <PageHeader
        eyebrow="Scholarship & Curriculum"
        title={
          <>
            Intellectual Rigour With{" "}
            <span className="italic font-normal text-[#E2C686]">
              Human Warmth
            </span>
          </>
        }
        description="Our integrated British-Nigerian curriculum builds deep literacy, scientific curiosity, and articulate confidence at every stage from 18 months to 17 years."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Academics" }]}
      />

      {/* Academic Philosophy Pillars */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Academic Philosophy
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                Depth over haste. Understanding over cramming.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                Every lesson at Kingsbridge Academy follows a clear intellectual arc: structured
                explanation, guided questioning, collaborative inquiry, and thoughtful
                feedback.
              </p>
            </Reveal>
            <div className="lg:col-span-7 grid grid-cols-1 gap-5">
              {ACADEMIC_PILLARS.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delay={i * 0.08}>
                    <div className="flex items-start gap-5 rounded-3xl border border-[#E2E6EF] bg-[#F5F6F8]/70 p-6 sm:p-7">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#101D3A] text-[#D8B979]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#101D3A]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5B667E]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CurvedDivider variant="champagne-crest" fillColor="#F5F6F8" />

      {/* Three Educational Levels Showcase */}
      <section className="bg-[#F5F6F8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
              The Three Divisions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
              Explore each stage of the Kingsbridge Academy journey
            </h2>
          </Reveal>

          {ACADEMIC_LEVELS.map((level, index) => (
            <Reveal key={level.slug} delay={0.05}>
              <article className="overflow-hidden rounded-[2.5rem] border border-[#E2E6EF] bg-white shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                  <div
                    className={`lg:col-span-5 relative min-h-[290px] sm:min-h-[340px] h-full ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={level.image}
                      alt={level.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="lg:col-span-7 p-7 sm:p-11">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-[#101D3A] px-3.5 py-1 text-xs font-semibold text-[#D8B979]">
                        {level.ageRange}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7D3E]">
                        {level.grades}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                      {level.title}
                    </h3>
                    <p className="mt-1 font-display text-lg italic text-[#9E7D3E]">
                      {level.subtitle}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                      {level.summary}
                    </p>
                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {level.curriculumFocus.map((focus) => (
                        <li
                          key={focus}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#2D3952]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#C6A15B] shrink-0 mt-0.5" />
                          <span>{focus}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <Link
                        href={level.href}
                        className="inline-flex items-center gap-2 rounded-full bg-[#101D3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#18294F]"
                      >
                        <span>Visit {level.title} Page</span>
                        <ArrowRight className="h-4 w-4 text-[#D8B979]" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

