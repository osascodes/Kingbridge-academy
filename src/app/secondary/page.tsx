import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Atom, Award, Compass, GraduationCap } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { CurvedDivider } from "@/components/ui/CurvedDivider";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Secondary College",
  description:
    "Cambridge IGCSE, WASSCE, pure sciences, leadership, and global university counselling at Kingsbridge Academy Secondary College.",
};

const PATHWAYS = [
  {
    stage: "Junior Secondary · JSS 1 – JSS 3 (Years 7 – 9)",
    focus: "Broad Liberal Arts, Pure Sciences & Checkpoint Foundations",
    subjects: [
      "English Language & Literature",
      "Mathematics & Additional Problem Solving",
      "Integrated Science, ICT & Robotics",
      "Nigerian History, Civic Studies & French",
      "Fine Art, Music & Business Foundations",
    ],
    outcomes: "Cambridge Lower Secondary Checkpoint & Nigerian BECE",
  },
  {
    stage: "Senior Secondary · SSS 1 – SSS 3 (Years 10 – 12)",
    focus: "Specialist Streams, Research & University Matriculation",
    subjects: [
      "Sciences: Physics, Chemistry, Biology & Further Maths",
      "Humanities & Law: Literature, Government & History",
      "Commerce: Economics, Accounting & Enterprise",
      "Computer Science, Data Literacy & Technical Drawing",
      "SAT, IELTS & Global University Portfolio Advisory",
    ],
    outcomes: "Cambridge IGCSE & West African Senior School Certificate (WASSCE)",
  },
];

export default function SecondaryPage() {
  return (
    <div className="bg-white text-[#101D3A]">
      <PageHeader
        eyebrow="Secondary College · JSS 1 – SSS 3 (Ages 11 – 17)"
        title={
          <>
            Secondary{" "}
            <span className="italic font-normal text-[#E2C686]">
              College
            </span>
          </>
        }
        description="Rigorous academic preparation, specialist laboratories, critical debate, and personalised university guidance for confident young men and women."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Academics", href: "/academics" },
          { label: "Secondary" },
        ]}
      />

      {/* STEM & Scholarship Split */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg">
                <div className="relative aspect-[4/3] overflow-hidden rounded-tr-[5rem] rounded-bl-[5rem] rounded-tl-3xl rounded-br-3xl shadow-xl">
                  <Image
                    src="/images/secondary-science.jpg"
                    alt="Kingsbridge Academy Senior Secondary scholars conducting chemistry and microscopy research"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#101D3A] p-5 text-white">
                    <p className="font-display text-3xl font-semibold text-[#D8B979]">
                      98.6%
                    </p>
                    <p className="mt-1 text-xs text-white/75">
                      A*–B / Distinction-Credit pass rate
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E2E6EF] bg-[#F5F6F8] p-5">
                    <p className="font-display text-3xl font-semibold text-[#101D3A]">
                      100%
                    </p>
                    <p className="mt-1 text-xs text-[#5B667E]">
                      University &amp; Sixth Form progression
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Academic Distinction &amp; Leadership
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                Cultivating independent thinkers ready for the world&apos;s leading
                universities.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                At Kingsbridge Academy Secondary College, students engage deeply with pure
                sciences, literature, mathematics, and social inquiry under subject
                specialists. Weekly seminars, practical lab investigations, and Model UN
                debates sharpen analytical clarity.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Atom, label: "Dedicated Physics, Chemistry & Bio Suites" },
                  { icon: Award, label: "IGCSE & WASSCE Dual Certification" },
                  { icon: Compass, label: "1-on-1 University & Career Counselling" },
                  { icon: GraduationCap, label: "Prefectship & Duke of Edinburgh" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-2xl border border-[#ECEEF3] bg-[#F5F6F8]/80 p-3.5 text-xs font-semibold text-[#101D3A]"
                    >
                      <Icon className="h-4 w-4 text-[#9E7D3E] shrink-0" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 rounded-full bg-[#101D3A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#18294F]"
                >
                  <span>Apply for JSS 1 or Senior Transfer</span>
                  <ArrowRight className="h-4 w-4 text-[#D8B979]" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CurvedDivider variant="champagne-crest" fillColor="#F5F6F8" />

      {/* Junior vs Senior Secondary Structure */}
      <section className="bg-[#F5F6F8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
              Curriculum Structure
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
              Junior &amp; Senior Secondary Pathways
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PATHWAYS.map((pathway, i) => (
              <Reveal key={pathway.stage} delay={i * 0.1}>
                <div className="h-full rounded-[2rem] border border-[#E2E6EF] bg-white p-8 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7D3E]">
                    {pathway.stage}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#101D3A]">
                    {pathway.focus}
                  </h3>
                  <ul className="mt-6 space-y-3 border-t border-[#ECEEF3] pt-5">
                    {pathway.subjects.map((sub) => (
                      <li
                        key={sub}
                        className="flex items-center gap-3 text-sm text-[#2D3952]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C6A15B]" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 rounded-2xl bg-[#101D3A] px-5 py-4 text-white">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#D8B979]">
                      Key Examinations
                    </p>
                    <p className="mt-1 text-sm font-medium">{pathway.outcomes}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

