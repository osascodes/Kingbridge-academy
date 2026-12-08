import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, Cpu, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { CurvedDivider } from "@/components/ui/CurvedDivider";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Primary School",
  description:
    "Foundational Cambridge Primary literacy, mastery mathematics, coding, and character education for Years 1–6 at Kingsbridge Academy.",
};

const PRIMARY_SUBJECTS = [
  {
    icon: BookOpen,
    title: "Literacy, Oracy & Literature",
    description:
      "Daily guided reading, creative composition, grammar precision, and confident public speaking through weekly class assemblies.",
  },
  {
    icon: Calculator,
    title: "Mastery Mathematics",
    description:
      "Concrete-pictorial-abstract problem solving that builds deep number sense, mental agility, and enthusiasm for logical puzzles.",
  },
  {
    icon: Cpu,
    title: "Science, Coding & Digital Design",
    description:
      "Weekly laboratory discovery, Scratch and Python foundations, robotics kits, and responsible digital citizenship.",
  },
  {
    icon: Sparkles,
    title: "Nigerian Heritage, French & Character",
    description:
      "History, geography, French conversation, Yoruba/Igbo enrichment, courtesy, and house leadership across Years 1–6.",
  },
];

export default function PrimaryPage() {
  return (
    <div className="bg-white text-[#101D3A]">
      <PageHeader
        eyebrow="Lower & Upper Primary · Years 1 – 6 (Ages 5 – 11)"
        title={
          <>
            Primary{" "}
            <span className="italic font-normal text-[#E2C686]">
              School
            </span>
          </>
        }
        description="Building rock-solid literacy, fluent mathematical reasoning, creative curiosity, and courteous character during the most formative years of childhood."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Academics", href: "/academics" },
          { label: "Primary" },
        ]}
      />

      {/* Main Overview */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Foundational Excellence
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                Where disciplined habits meet joyful discovery.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#2D3952]">
                In Years 1 to 6, pupils transition smoothly from early decoding and
                counting into articulate writers, curious young scientists, and
                thoughtful problem solvers. Each class is capped at eighteen pupils with
                both a Lead Form Teacher and a Teaching Assistant in Lower Primary.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                Alongside English and Mathematics, pupils receive specialist instruction
                in Science, ICT &amp; Coding, Music, Fine Art, French, and Physical
                Education—culminating in the Year 6 Cambridge Primary Checkpoint and
                seamless preparation for Secondary College.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 rounded-full bg-[#101D3A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#18294F]"
                >
                  <span>Enquire for Primary Entry</span>
                  <ArrowRight className="h-4 w-4 text-[#D8B979]" />
                </Link>
                <Link
                  href="/secondary"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DDE1EA] px-6 py-3.5 text-sm font-semibold text-[#101D3A] hover:bg-[#F5F6F8]"
                >
                  <span>Explore Secondary College</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg">
                <div className="relative aspect-[4/3] overflow-hidden rounded-t-[8rem] rounded-b-3xl shadow-xl border-4 border-[#F5F6F8]">
                  <Image
                    src="/images/primary-classroom.jpg"
                    alt="Kingsbridge Academy Primary pupils in navy vests and striped ties collaborating on STEM projects"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CurvedDivider variant="asymmetric-wave" fillColor="#F5F6F8" />

      {/* Core Curriculum Grid */}
      <section className="bg-[#F5F6F8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
              Core Curriculum &amp; Character
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
              Four balanced dimensions of Primary scholarship
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRIMARY_SUBJECTS.map((subj, idx) => {
              const Icon = subj.icon;
              return (
                <Reveal key={subj.title} delay={idx * 0.08}>
                  <div className="h-full rounded-3xl border border-[#E2E6EF] bg-white p-7 sm:p-8 shadow-sm">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#101D3A] text-[#D8B979]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-[#101D3A]">
                        {subj.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5B667E]">
                      {subj.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

