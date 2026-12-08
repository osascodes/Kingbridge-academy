import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Music, ShieldCheck, Trophy } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { CurvedDivider } from "@/components/ui/CurvedDivider";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ClubsShowcase } from "@/components/student-life/ClubsShowcase";

export const metadata: Metadata = {
  title: "Student Life",
  description:
    "Clubs, societies, sport, performing arts, the House system, and student leadership at Kingsbridge Academy, Lagos.",
};

const HOUSES = [
  { name: "Zuma House", colour: "bg-[#101D3A] text-[#D8B979]", virtue: "Steadfastness" },
  { name: "Niger House", colour: "bg-[#1E3A5F] text-white", virtue: "Exploration" },
  { name: "Benue House", colour: "bg-[#8C6A2B] text-white", virtue: "Fellowship" },
  { name: "Ogun House", colour: "bg-[#2C3E50] text-[#E2C686]", virtue: "Courage" },
];

export default function StudentLifePage() {
  return (
    <div className="bg-white text-[#101D3A]">
      <PageHeader
        eyebrow="Co-Curricular & Pastoral Life"
        title={
          <>
            Vibrant Afternoons,{" "}
            <span className="italic font-normal text-[#E2C686]">
              Lifelong Friendships
            </span>
          </>
        }
        description="Scholarship flourishes alongside sport, debate, orchestra, visual arts, and student-led service—helping every young person discover their voice."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Student Life" }]}
      />

      {/* Editorial Feature Trio */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
                Whole-Child Formation
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                Leadership learned on the pitch, stage, and prefect council.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                Every Tuesday, Wednesday, and Thursday afternoon, textbooks give way to
                over twenty-eight curated clubs and varsity sports squads. From Year 1
                through SSS 3, pupils also belong to one of four historic Houses—creating
                mentorship bonds across age groups.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3.5">
                {HOUSES.map((house) => (
                  <div
                    key={house.name}
                    className={`rounded-2xl p-4 ${house.colour}`}
                  >
                    <p className="font-display text-xl font-semibold">{house.name}</p>
                    <p className="text-xs opacity-80 mt-0.5">House of {house.virtue}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[6rem] rounded-b-3xl shadow-lg">
                  <Image
                    src="/images/hero-campus.jpg"
                    alt="Kingsbridge Academy prefects walking on campus"
                    fill
                    sizes="(max-width: 1024px) 50vw, 24vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <div className="relative aspect-square overflow-hidden rounded-full border-4 border-[#F5F6F8] shadow-lg">
                    <Image
                      src="/images/library-study.jpg"
                      alt="Literary society students studying in the library"
                      fill
                      sizes="(max-width: 1024px) 50vw, 22vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="rounded-3xl bg-[#F5F6F8] p-5 border border-[#E2E6EF]">
                    <div className="flex items-center gap-2 text-[#9E7D3E] text-xs font-semibold uppercase tracking-wider">
                      <Trophy className="h-4 w-4" />
                      <span>Prefectship</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5B667E]">
                      Elected Senior Prefects &amp; House Captains lead morning assemblies
                      and peer mentoring.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CurvedDivider variant="gentle-arc" fillColor="#F5F6F8" />

      {/* Interactive Clubs & Societies Directory */}
      <section className="bg-[#F5F6F8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
              Clubs &amp; Societies
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
              Explore afternoon enrichment by interest
            </h2>
          </Reveal>

          <ClubsShowcase />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Music,
                title: "Music & Cultural Heritage",
                text: "Termly recitals uniting classical piano, strings, choral harmony, and traditional Yoruba & Igbo ensembles.",
              },
              {
                icon: Award,
                title: "Duke of Edinburgh & Expeditions",
                text: "Outdoor leadership, teamwork expeditions, and Lagos community literacy projects for Senior scholars.",
              },
              {
                icon: ShieldCheck,
                title: "Pastoral Care & Wellbeing",
                text: "Full-time school counsellor, restorative guidance circles, and positive digital citizenship coaching.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-[#101D3A] p-7 text-white"
                >
                  <Icon className="h-6 w-6 text-[#D8B979]" />
                  <h3 className="mt-4 font-display text-2xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-[#101D3A] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#18294F]"
            >
              <span>See Student Life in the Gallery</span>
              <ArrowRight className="h-4 w-4 text-[#D8B979]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

