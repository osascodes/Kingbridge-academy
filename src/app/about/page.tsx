import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Eye, HeartHandshake, ShieldCheck } from "lucide-react";
import { LEADERSHIP_TEAM, SCHOOL_INFO } from "@/data/schoolData";
import { PageHeader } from "@/components/ui/PageHeader";
import { CurvedDivider } from "@/components/ui/CurvedDivider";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";
import { IrokoCrest } from "@/components/brand/IrokoCrest";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the heritage, educational philosophy, mission, core values, and leadership team of Kingsbridge Academy in Lekki Phase 1, Lagos.",
};

const CORE_VALUES = [
  {
    title: "Integrity (Ọmọlúàbí Poise)",
    detail:
      "Honesty in speech, accountability in conduct, and quiet dignity whether in the classroom or on the sports field.",
  },
  {
    title: "Intellectual Curiosity",
    detail:
      "We teach scholars how to question deeply, investigate evidence, and think independently beyond rote memorisation.",
  },
  {
    title: "Compassionate Community",
    detail:
      "Every pupil belongs to a caring house and tutor group where kindness, mentorship, and mutual respect are daily norms.",
  },
  {
    title: "Global Fluency & Roots",
    detail:
      "Proudly Nigerian in heritage and identity, while cultivating the academic polish to excel at the world's finest universities.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-[#101D3A]">
      <PageHeader
        eyebrow="Heritage & Identity"
        title={
          <>
            Rooted in Lagos,{" "}
            <span className="italic font-normal text-[#E2C686]">
              Shaping Thoughtful Leaders
            </span>
          </>
        }
        description="Founded in 2012, Kingsbridge Academy exists to offer Nigerian and international families an unhurried, rigorous, and deeply humane education from Early Years to University Readiness."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* History & Background + Crest Composition */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Our Story &amp; Founding
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                Named for endurance, built for generations.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#2D3952]">
                Kingsbridge Academy opened its doors in Lekki Phase 1 in{" "}
                {SCHOOL_INFO.founded} with forty-two foundation pupils and a clear
                conviction: Lagos families should not have to choose between strong moral
                formation and world-class academic standards.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                Over fourteen years, our campus has matured into a serene, purpose-built
                learning sanctuary spanning Nursery, Primary, and Secondary College.
                Every architectural detail—from shaded courtyard walkways to our
                double-height library—reflects our belief that calm, dignified spaces
                inspire disciplined minds.
              </p>
              <div className="mt-8 flex items-center gap-5 rounded-3xl border border-[#E2E6EF] bg-[#F5F6F8] p-5">
                <IrokoCrest className="h-16 w-16 shrink-0" showScroll />
                <div>
                  <p className="font-display text-xl font-semibold text-[#101D3A]">
                    The Kingsbridge Academy Crest
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B667E]">
                    Our shield unites the sheltering Kingsbridge canopy, the open book of
                    scholarship, and a guiding star—symbolising moral steadiness and
                    global aspiration.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg">
                <div className="relative aspect-[4/3] overflow-hidden rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-3xl rounded-bl-3xl shadow-xl">
                  <Image
                    src="/images/hero-campus.jpg"
                    alt="Kingsbridge Academy Secondary scholars on the Lekki Phase 1 courtyard"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#101D3A] p-5 text-white">
                    <p className="font-display text-3xl font-semibold text-[#D8B979]">
                      14+ Years
                    </p>
                    <p className="mt-1 text-xs text-white/75">
                      Continuous educational excellence in Lagos
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E2E6EF] bg-[#F5F6F8] p-5">
                    <p className="font-display text-3xl font-semibold text-[#101D3A]">
                      620+
                    </p>
                    <p className="mt-1 text-xs text-[#5B667E]">
                      Scholars across Nursery, Primary &amp; Secondary
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CurvedDivider variant="gentle-arc" fillColor="#F5F6F8" />

      {/* Mission, Vision & Educational Philosophy */}
      <section className="bg-[#F5F6F8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
            <Reveal>
              <div className="h-full rounded-[2rem] bg-[#101D3A] p-8 sm:p-10 text-white shadow-lg">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#C6A15B] text-[#091226]">
                  <Compass className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-display text-3xl font-semibold">Our Mission</h2>
                <p className="mt-3 text-base leading-relaxed text-white/80">
                  To nurture intellectually curious, morally grounded, and articulate
                  young people through an integrated British-Nigerian education delivered
                  in a warm, disciplined, and inclusive community.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-[2rem] border border-[#E2E6EF] bg-white p-8 sm:p-10 shadow-sm">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F6F8] text-[#101D3A]">
                  <Eye className="h-5 w-5 text-[#9E7D3E]" />
                </span>
                <h2 className="mt-5 font-display text-3xl font-semibold text-[#101D3A]">
                  Our Vision
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#5B667E]">
                  To be West Africa&apos;s benchmark independent school—recognised for
                  graduates who pair scholarly distinction with integrity, cultural
                  confidence, and quiet leadership across the world.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Core Values */}
          <Reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
              Core Values &amp; Philosophy
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
              Four pillars guiding every classroom and courtyard conversation
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <StaggerItem key={val.title}>
                <div className="h-full rounded-3xl border border-[#E2E6EF] bg-white p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#101D3A] text-xs font-semibold text-[#D8B979]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#101D3A]">
                      {val.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5B667E]">
                    {val.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Principal's Full Message */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-[2.5rem] bg-[#101D3A] p-8 sm:p-14 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4 flex flex-col items-center text-center">
                <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-[#C6A15B]">
                  <Image
                    src="/images/principal-portrait.jpg"
                    alt="Dr. Folake Adeyemi, Principal of Kingsbridge Academy"
                    fill
                    sizes="256px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-5 font-display text-2xl font-semibold">
                  Dr. Folake Adeyemi
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#D8B979] mt-1">
                  Principal &amp; Head of School
                </p>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D8B979]">
                  Principal&apos;s Welcome Address
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold">
                  Raising scholars who think clearly and act honourably.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-white/80">
                  Dear Parents and Prospective Families, welcome to Kingsbridge Academy.
                  Choosing the right school is among the most consequential decisions a
                  family makes. You are entrusting a community with your child&apos;s
                  curiosity, friendships, habits of mind, and sense of self.
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-white/80">
                  Our educational philosophy rests on unhurried mastery. Rather than
                  overloading young learners with premature pressure, we build deep
                  literacy, fluent numeracy, scientific questioning, and eloquent
                  communication step by step—supported by pastoral tutors who partner
                  closely with parents every term.
                </p>
                <div className="pt-2 flex flex-wrap gap-6 text-xs text-[#D8B979]">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" /> Safeguarding Accredited
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <HeartHandshake className="h-4 w-4" /> Restorative Pastoral Ethos
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* School Leadership Team */}
      <section className="bg-[#F5F6F8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Executive Leadership
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                Seasoned educators guiding every division
              </h2>
            </div>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-full bg-[#101D3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#18294F] transition-colors self-start"
            >
              <span>Meet Us on a Campus Tour</span>
              <ArrowRight className="h-4 w-4 text-[#D8B979]" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LEADERSHIP_TEAM.map((leader, idx) => (
              <Reveal key={leader.id} delay={idx * 0.08}>
                <article className="flex flex-col sm:flex-row items-center sm:items-start gap-6 rounded-3xl border border-[#E2E6EF] bg-white p-6 sm:p-7 shadow-sm">
                  <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-2 border-[#C6A15B]/70">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  </div>
                  <div className="text-center sm:text-left">
                    <h3 className="font-display text-2xl font-semibold text-[#101D3A]">
                      {leader.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E7D3E] mt-0.5">
                      {leader.role}
                    </p>
                    <p className="text-xs text-[#5B667E] mt-1">{leader.qualification}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#2D3952]">
                      {leader.bio}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

