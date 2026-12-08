import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Compass,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import {
  ACADEMIC_LEVELS,
  FACILITIES,
  GALLERY_ITEMS,
  HERO_METRICS,
  NEWS_ARTICLES,
  SCHOOL_INFO,
  UPCOMING_EVENTS,
  WHY_CHOOSE_US,
} from "@/data/schoolData";
import { CurvedDivider } from "@/components/ui/CurvedDivider";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";
import { CountUp } from "@/components/ui/CountUp";
import { TestimonialSlider } from "@/components/home/TestimonialSlider";
import { IrokoCrest } from "@/components/brand/IrokoCrest";

export default function HomePage() {
  const leadNews = NEWS_ARTICLES[0];
  const secondaryNews = NEWS_ARTICLES.slice(1, 4);

  return (
    <div className="bg-white text-[#101D3A] overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[640px] lg:min-h-[760px] flex items-center bg-[#091226] text-white overflow-hidden">
        <Image
          src="/images/hero-campus.jpg"
          alt="Kingsbridge Academy students walking in tailored navy blazers on the Lekki campus courtyard"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        {/* Editorial Navy Gradient Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#091226]/92 via-[#101D3A]/65 to-[#101D3A]/20"
          aria-hidden="true"
        />
        {/* Subtle Champagne Decorative Arc */}
        <div
          className="pointer-events-none absolute -right-28 top-12 h-[420px] w-[420px] rounded-full border border-[#C6A15B]/25 hidden lg:block animate-gentle-float"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 pt-16 pb-28 sm:pt-20 sm:pb-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C6A15B]/45 bg-[#101D3A]/70 px-4 py-1.5 backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-[#C6A15B]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B979]">
                    Nursery · Primary · Secondary · Lekki, Lagos
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[4.25rem] font-semibold leading-[1.06] tracking-tight text-white">
                  Excellence Through Knowledge,{" "}
                  <span className="italic font-medium text-[#E2C686]">
                    Reaching the World.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/85">
                  Kingsbridge Academy is an independent co-educational day school in Lekki
                  Phase 1 uniting rigorous British-Nigerian scholarship, bespoke pastoral
                  mentorship, and disciplined poise from Early Years through Sixth-Form
                  readiness.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C6A15B] px-7 py-3.5 text-sm font-semibold text-[#091226] shadow-lg shadow-[#091226]/30 transition-all hover:bg-[#D8B979] hover:-translate-y-0.5"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-[#101D3A]"
                >
                  <span>Explore Our School</span>
                </Link>
                </div>
              </Reveal>
            </div>

            {/* Subtle Crest Floating Medallion on Desktop */}
            <div className="hidden lg:flex lg:col-span-4 justify-end">
              <div className="relative rounded-[2.5rem] border border-[#C6A15B]/35 bg-[#101D3A]/75 p-8 backdrop-blur-md max-w-xs text-center shadow-2xl">
                <IrokoCrest className="mx-auto h-24 w-24" showScroll tone="light" />
                <p className="mt-4 font-display text-xl italic text-[#E2C686]">
                  &ldquo;{SCHOOL_INFO.motto}&rdquo;
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/70">
                  2026 / 2027 Admissions Open
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Curved bottom transition into white */}
        <div className="absolute bottom-0 inset-x-0 z-10">
          <CurvedDivider variant="asymmetric-wave" fillColor="#FFFFFF" />
        </div>
      </section>

      {/* 2. SCHOOL ACHIEVEMENTS & HIGHLIGHTS */}
      <section className="relative z-20 -mt-10 sm:-mt-14 pb-12 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HERO_METRICS.map((metric) => (
              <StaggerItem key={metric.label}>
                <div className="h-full rounded-3xl border border-[#E2E6EF] bg-white p-6 sm:p-7 shadow-lg shadow-[#101D3A]/[0.05] transition-transform duration-300 hover:-translate-y-1">
                  <p className="font-display text-4xl sm:text-5xl font-semibold text-[#101D3A]">
                    <CountUp value={metric.value} />
                  </p>
                  <div className="my-3 h-0.5 w-10 bg-[#C6A15B]" />
                  <h2 className="font-sans text-sm font-semibold text-[#101D3A]">
                    {metric.label}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B667E]">
                    {metric.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. WELCOME TO KINGSBRIDGE ACADEMY (Organic Overlapping Composition) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Editorial Photo Composition with Oval + Circular Cutouts */}
            <Reveal className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg">
                {/* Soft Curved Alabaster Backing Shape */}
                <div
                  className="absolute -inset-4 sm:-inset-6 rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-[2rem] rounded-bl-[2rem] bg-[#F5F6F8] -z-10"
                  aria-hidden="true"
                />
                {/* Champagne Gold Hairline Orbit */}
                <div
                  className="pointer-events-none absolute -top-5 -right-5 h-36 w-36 rounded-full border border-[#C6A15B]/50 -z-10"
                  aria-hidden="true"
                />

                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[12rem] rounded-b-[2rem] border-4 border-white shadow-xl shadow-[#101D3A]/10">
                  <Image
                    src="/images/library-study.jpg"
                    alt="Kingsbridge Academy students reading inside the sunlit oak library"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>

                {/* Overlapping Circular Portrait Accent */}
                <div className="absolute -bottom-6 -right-3 sm:-right-8 h-36 w-36 sm:h-44 sm:w-44 overflow-hidden rounded-full border-4 border-white shadow-xl bg-[#101D3A]">
                  <Image
                    src="/images/nursery-learning.jpg"
                    alt="Early years pupils in the Nursery Sanctuary"
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>

            {/* Editorial Copy */}
            <Reveal delay={0.12} className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Welcome to Kingsbridge Academy
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.12] text-[#101D3A]">
                An Unhurried Sanctuary for{" "}
                <span className="italic font-normal text-[#9E7D3E]">
                  Serious Scholarship
                </span>{" "}
                &amp; Joyful Childhood.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#2D3952]">
                Like the deep roots of knowledge that inspire our motto, a truly great
                school offers deep roots and expansive shelter. Founded in Lagos in{" "}
                {SCHOOL_INFO.founded}, Kingsbridge Academy brings together seasoned
                educators, calm sunlit architecture, and an integrated British-Nigerian
                curriculum.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                Whether a three-year-old is discovering letter sounds in our Montessori
                Nursery or a senior scholar is refining an IGCSE Chemistry investigation,
                every child is guided toward intellectual independence, courteous bearing,
                and purposeful global citizenship.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#ECEEF3] pt-7">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F6F8] text-[#101D3A]">
                    <Award className="h-5 w-5 text-[#9E7D3E]" />
                  </span>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[#101D3A]">
                      Dual Curriculum Mastery
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5B667E]">
                      Cambridge EYFS, Primary, IGCSE &amp; WASSCE pathways.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F6F8] text-[#101D3A]">
                    <Users className="h-5 w-5 text-[#9E7D3E]" />
                  </span>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[#101D3A]">
                      Pastoral House System
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5B667E]">
                      Cross-age mentorship across Zuma, Niger, Benue &amp; Ogun Houses.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#101D3A] group"
                >
                  <span className="border-b border-[#C6A15B] pb-0.5 transition-colors group-hover:border-[#101D3A]">
                    Discover Our Heritage &amp; Philosophy
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#9E7D3E] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CURVED TRANSITION INTO SOFT ALABASTER */}
      <CurvedDivider variant="gentle-arc" fillColor="#F5F6F8" />

      {/* 4. WHY PARENTS CHOOSE US (Editorial Staggered Split — Not 4 Identical Boxes) */}
      <section className="bg-[#F5F6F8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                The Kingsbridge Academy Distinction
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#101D3A]">
                Why discerning Lagos families entrust their children to us.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                Parents choose Kingsbridge Academy not for flashy promises, but for quiet
                consistency: calm classrooms, high moral expectations, articulate
                teachers, and measurable academic poise.
              </p>

              {/* Softly Curved Feature Pill Image */}
              <div className="mt-8 relative aspect-[16/10] w-full overflow-hidden rounded-tr-[4rem] rounded-bl-[4rem] rounded-tl-2xl rounded-br-2xl shadow-md">
                <Image
                  src="/images/primary-classroom.jpg"
                  alt="Kingsbridge Academy Primary students working attentively with their teacher"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7 space-y-5">
              {WHY_CHOOSE_US.map((pillar, idx) => (
                <Reveal key={pillar.number} delay={idx * 0.08}>
                  <div
                    className={`rounded-3xl border border-[#E2E6EF] bg-white p-7 sm:p-8 shadow-sm transition-all hover:shadow-md ${
                      idx % 2 === 1 ? "lg:ml-8" : ""
                    }`}
                  >
                    <div className="flex items-start gap-5">
                      <span className="font-display text-3xl sm:text-4xl font-semibold text-[#C6A15B] leading-none">
                        {pillar.number}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#101D3A]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#5B667E]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ACADEMIC PROGRAMMES PREVIEW (Distinct Arch Silhouettes) */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Academic Pathways
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101D3A]">
                One seamless journey from{" "}
                <span className="italic font-normal text-[#9E7D3E]">
                  first wonder
                </span>{" "}
                to university.
              </h2>
            </div>
            <Link
              href="/academics"
              className="inline-flex items-center gap-2 rounded-full border border-[#101D3A] px-6 py-2.5 text-sm font-semibold text-[#101D3A] transition-colors hover:bg-[#101D3A] hover:text-white self-start md:self-auto"
            >
              <span>Explore Full Curriculum</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {ACADEMIC_LEVELS.map((level, index) => (
              <StaggerItem key={level.slug}>
                <article className="group flex h-full flex-col rounded-[2.25rem] border border-[#E2E6EF] bg-[#F5F6F8]/65 p-5 transition-all duration-300 hover:bg-white hover:shadow-xl hover:shadow-[#101D3A]/[0.06]">
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden ${
                      index === 1
                        ? "rounded-t-[7rem] rounded-b-2xl"
                        : "rounded-[1.75rem]"
                    }`}
                  >
                    <Image
                      src={level.image}
                      alt={level.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 32vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 rounded-full bg-[#101D3A]/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E2C686] backdrop-blur-sm">
                      {level.ageRange}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col px-2 pt-6 pb-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7D3E]">
                      {level.grades}
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#101D3A]">
                      {level.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5B667E]">
                      {level.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#E2E6EF] pt-4 text-xs font-medium text-[#2D3952]">
                      {level.curriculumFocus.slice(0, 3).map((point) => (
                        <li key={point} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#C6A15B]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <Link
                        href={level.href}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#101D3A] group-hover:text-[#9E7D3E] transition-colors"
                      >
                        <span>Explore {level.title}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* CURVED CHAMPAGNE CREST TRANSITION INTO DEEP NAVY */}
      <CurvedDivider variant="champagne-crest" fillColor="#101D3A" />

      {/* 6. PRINCIPAL'S WELCOME MESSAGE (Deep Navy Editorial Feature) */}
      <section className="relative bg-[#101D3A] text-white py-16 sm:py-24 overflow-hidden">
        <div
          className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full border border-[#C6A15B]/15 translate-x-1/3 -translate-y-1/3"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Circular / Oval Portrait Composition */}
            <Reveal className="lg:col-span-5 flex justify-center">
              <div className="relative">
                <div
                  className="absolute -inset-4 rounded-full border border-[#C6A15B]/40"
                  aria-hidden="true"
                />
                <div
                  className="absolute -bottom-3 -left-3 h-24 w-24 rounded-full bg-[#C6A15B]/20 blur-xl"
                  aria-hidden="true"
                />
                <div className="relative h-72 w-72 sm:h-88 sm:w-88 overflow-hidden rounded-full border-4 border-[#C6A15B]/75 shadow-2xl">
                  <Image
                    src="/images/principal-portrait.jpg"
                    alt="Dr. Folake Adeyemi, Principal and Head of School at Kingsbridge Academy"
                    fill
                    sizes="(max-width: 640px) 288px, 352px"
                    className="object-cover"
                  />
                </div>
                <div className="mt-5 text-center">
                  <p className="font-display text-2xl font-semibold text-white">
                    Dr. Folake Adeyemi
                  </p>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#D8B979] mt-1">
                    Principal &amp; Head of School
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D8B979]">
                From the Principal&apos;s Desk
              </p>
              <blockquote className="mt-4 font-display text-2xl sm:text-3xl lg:text-[2.2rem] italic leading-snug text-white">
                &ldquo;Education at its finest does not merely prepare young people to
                pass examinations—it steadies their conscience, sharpens their curiosity,
                and equips them to serve with grace.&rdquo;
              </blockquote>
              <p className="mt-6 text-base leading-relaxed text-white/80">
                When parents walk through the gates of Kingsbridge Academy, they immediately
                sense the calm intentionality of our campus. Our faculty knows each child
                deeply—celebrating every breakthrough in phonics, mathematical reasoning,
                scientific inquiry, music, and sport.
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                I warmly invite you to visit us in Lekki Phase 1, meet our scholars in
                person, and experience how heritage and modern excellence live side by
                side every day.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#091226] transition-colors hover:bg-[#D8B979]"
                >
                  <span>Read Full Message &amp; Leadership</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CurvedDivider variant="asymmetric-wave" fillColor="#FFFFFF" bgColor="#101D3A" />

      {/* 7. FACILITIES & STUDENT LIFE EDITORIAL SHOWCASE */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Campus &amp; Facilities
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101D3A]">
                Purpose-built spaces for discovery, sport, and quiet reflection.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:text-right">
              <Link
                href="/facilities"
                className="inline-flex items-center gap-2 rounded-full border border-[#DDE1EA] bg-[#F5F6F8] px-6 py-3 text-sm font-semibold text-[#101D3A] transition-colors hover:border-[#101D3A] hover:bg-[#101D3A] hover:text-white"
              >
                <span>Tour All Campus Facilities</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          {/* Asymmetrical Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            {/* Large Left Feature: Science Labs */}
            <Reveal className="md:col-span-7">
              <div className="group relative h-full min-h-[380px] overflow-hidden rounded-[2.5rem] bg-[#101D3A]">
                <Image
                  src={FACILITIES[1].image}
                  alt={FACILITIES[1].imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091226]/90 via-[#091226]/30 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-7 sm:p-9 text-white">
                  <span className="inline-block rounded-full bg-[#C6A15B] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#091226]">
                    {FACILITIES[1].category}
                  </span>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold">
                    {FACILITIES[1].title}
                  </h3>
                  <p className="mt-2 text-sm text-white/80 max-w-xl">
                    {FACILITIES[1].tagline}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Stacked Oval + Rounded Cards */}
            <div className="md:col-span-5 flex flex-col gap-6">
              <Reveal delay={0.1}>
                <div className="group relative min-h-[220px] overflow-hidden rounded-tr-[4rem] rounded-bl-[4rem] rounded-tl-3xl rounded-br-3xl bg-[#101D3A]">
                  <Image
                    src={FACILITIES[2].image}
                    alt={FACILITIES[2].imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091226]/90 via-[#091226]/35 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8B979]">
                      {FACILITIES[2].category}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold">
                      {FACILITIES[2].title}
                    </h3>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="group relative min-h-[220px] overflow-hidden rounded-[2rem] bg-[#101D3A]">
                  <Image
                    src={FACILITIES[3].image}
                    alt={FACILITIES[3].imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091226]/90 via-[#091226]/35 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8B979]">
                      {FACILITIES[3].category}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold">
                      {FACILITIES[3].title}
                    </h3>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Student Life Highlight Banner */}
          <Reveal delay={0.15} className="mt-12">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#E2E6EF] bg-[#F5F6F8] p-7 sm:p-11">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9E7D3E]">
                    <Sparkles className="h-4 w-4" />
                    <span>Beyond the Classroom</span>
                  </div>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                    Student Life, Leadership &amp; Creative Expression
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#5B667E]">
                    From Model UN diplomacy and Chamber Choir recitals to Robotics
                    tournaments and varsity athletics, Kingsbridge Academy students discover hidden
                    talents and lifelong friendships every afternoon.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {["Model United Nations", "Robotics Guild", "Chamber Orchestra", "Varsity Athletics"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#DDE1EA] bg-white px-4 py-1.5 text-xs font-semibold text-[#101D3A]"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                  <div className="mt-7">
                    <Link
                      href="/student-life"
                      className="inline-flex items-center gap-2 rounded-full bg-[#101D3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#18294F]"
                    >
                      <span>Explore Student Life</span>
                      <ArrowRight className="h-4 w-4 text-[#D8B979]" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="relative h-64 w-64 sm:h-72 sm:w-72 overflow-hidden rounded-full border-4 border-white shadow-xl">
                    <Image
                      src="/images/library-study.jpg"
                      alt="Kingsbridge Academy students in music, literature and creative enrichment"
                      fill
                      sizes="300px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. CURATED GALLERY PREVIEW */}
      <section className="bg-[#F5F6F8] py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Campus Life in Frames
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                A glimpse into daily life at Kingsbridge Academy
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#101D3A] hover:text-[#9E7D3E]"
            >
              <span>Open Full Photo Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-center">
            {GALLERY_ITEMS.slice(0, 4).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08}>
                <Link href="/gallery" className="group block">
                  <div
                    className={`relative aspect-[4/5] w-full overflow-hidden shadow-md transition-transform duration-500 group-hover:-translate-y-1 ${
                      idx === 1
                        ? "rounded-full aspect-square"
                        : idx === 2
                        ? "rounded-t-full rounded-b-3xl"
                        : "rounded-3xl"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 24vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#101D3A] group-hover:text-[#9E7D3E] transition-colors">
                    {item.title}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. NEWS & UPCOMING EVENTS PREVIEW */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Journal &amp; Calendar
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                News, Honours &amp; Forthcoming Events
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#101D3A] hover:text-[#9E7D3E]"
            >
              <span>All News &amp; Calendar</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Lead Story */}
            <Reveal className="lg:col-span-6">
              <Link
                href={`/news/${leadNews.slug}`}
                className="group block h-full rounded-[2rem] border border-[#E2E6EF] bg-[#F5F6F8]/60 p-5 transition-all hover:bg-white hover:shadow-xl hover:shadow-[#101D3A]/[0.05]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={leadNews.image}
                    alt={leadNews.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="pt-5 px-1">
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#9E7D3E]">
                    <span>{leadNews.category}</span>
                    <span className="text-[#CBD2E0]">•</span>
                    <span className="text-[#5B667E]">{leadNews.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#101D3A] group-hover:text-[#9E7D3E] transition-colors">
                    {leadNews.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5B667E]">
                    {leadNews.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101D3A]">
                    Read Story <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
                  </span>
                </div>
              </Link>
            </Reveal>

            {/* Right Column: Recent Dispatches & Key Dates */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                {secondaryNews.map((article) => (
                  <Reveal key={article.slug}>
                    <Link
                      href={`/news/${article.slug}`}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#ECEEF3] bg-white p-5 transition-all hover:border-[#C6A15B]/60 hover:shadow-md"
                    >
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7D3E]">
                          {article.category} · {article.date}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-semibold text-[#101D3A] group-hover:text-[#9E7D3E] transition-colors">
                          {article.title}
                        </h3>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F6F8] text-[#101D3A] group-hover:bg-[#101D3A] group-hover:text-white transition-colors">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>

              {/* Next Term Event Box */}
              <Reveal delay={0.1}>
                <div className="rounded-3xl bg-[#101D3A] p-6 text-white">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B979]">
                      <Calendar className="h-4 w-4" />
                      Next Open Morning
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                      {UPCOMING_EVENTS[0].day} {UPCOMING_EVENTS[0].month}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-2xl font-semibold">
                    {UPCOMING_EVENTS[0].title}
                  </h4>
                  <p className="mt-1 text-xs text-white/75 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" />
                    {UPCOMING_EVENTS[0].time} · {UPCOMING_EVENTS[0].location}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 10. PARENT TESTIMONIALS */}
      <section className="bg-[#F5F6F8] py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
              Voices of Our Families
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
              Trusted by parents across Victoria Island, Ikoyi &amp; Lekki
            </h2>
          </Reveal>
          <TestimonialSlider />
        </div>
      </section>

      {/* 11. ADMISSION CTA BAND */}
      <CurvedDivider variant="champagne-crest" fillColor="#101D3A" bgColor="#F5F6F8" />
      <section className="bg-[#101D3A] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/45 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B979]">
              <Compass className="h-3.5 w-3.5" />
              2026 / 2027 Admissions Open
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-5xl font-semibold leading-tight">
              Begin your child&apos;s journey at{" "}
              <span className="italic font-normal text-[#E2C686]">
                Kingsbridge Academy
              </span>
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-base leading-relaxed text-white/80">
              Schedule a private tour of our Lekki Phase 1 campus, meet our Head of
              School, and submit an admissions enquiry for Nursery, Primary, or Secondary
              entry.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#091226] transition-all hover:bg-[#D8B979]"
              >
                <span>Submit Admissions Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#101D3A]"
              >
                <BookOpen className="h-4 w-4 text-[#D8B979]" />
                <span>Speak With Admissions</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
