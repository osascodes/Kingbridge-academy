import React from "react";
import type { Metadata } from "next";
import { CheckCircle2, FileText, Phone } from "lucide-react";
import {
  ADMISSIONS_FAQS,
  ADMISSIONS_STEPS,
  SCHOOL_INFO,
} from "@/data/schoolData";
import { PageHeader } from "@/components/ui/PageHeader";
import { CurvedDivider } from "@/components/ui/CurvedDivider";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { Accordion } from "@/components/ui/Accordion";
import { AdmissionsEnquiryForm } from "@/components/forms/AdmissionsEnquiryForm";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Admissions process, entry requirements, FAQs, and online admissions enquiry for Kingsbridge Academy, Lekki Phase 1, Lagos.",
};

const REQUIREMENTS = [
  "Completed Kingsbridge Academy Admissions Enquiry / Application Form",
  "Two recent passport-size photographs of the prospective scholar",
  "Copy of birth certificate or international passport bio-data page",
  "Most recent academic reports (last two terms, for Year 1 – SSS 2 applicants)",
  "Immunisation record (for Creche, Nursery & Reception applicants)",
  "Character & transfer reference from current school (for Secondary entry)",
];

export default function AdmissionsPage() {
  return (
    <div className="bg-white text-[#101D3A]">
      <PageHeader
        eyebrow="Admissions · 2026 / 2027 Session"
        title={
          <>
            A Thoughtful Welcome to{" "}
            <span className="italic font-normal text-[#E2C686]">
              Our Community
            </span>
          </>
        }
        description="We welcome curious, kind-hearted students into Nursery, Primary, and Secondary year groups throughout the academic calendar, with main cohorts entering each September."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Admissions" }]}
      />

      {/* Admission Process Timeline */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
              Four Clear Stages
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
              From your first campus tour to the first day in navy blazer
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADMISSIONS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <div className="h-full rounded-[2rem] border border-[#E2E6EF] bg-[#F5F6F8]/70 p-7">
                  <span className="font-display text-4xl font-semibold text-[#C6A15B]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#101D3A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B667E]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CurvedDivider variant="gentle-arc" fillColor="#F5F6F8" />

      {/* Requirements + Enquiry Form Split */}
      <section className="bg-[#F5F6F8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="rounded-[2rem] border border-[#E2E6EF] bg-white p-7 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#101D3A] text-[#D8B979]">
                    <FileText className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101D3A]">
                    Application Requirements
                  </h2>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {REQUIREMENTS.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#2D3952]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#C6A15B] shrink-0 mt-1" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[2rem] bg-[#101D3A] p-7 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B979]">
                  Direct Admissions Desk
                </p>
                <p className="mt-2 font-display text-2xl font-semibold">
                  Prefer to speak with our Registrar?
                </p>
                <p className="mt-2 text-sm text-white/75">
                  {SCHOOL_INFO.admissionsHours}
                </p>
                <a
                  href="tel:+2348094765648"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#D8B979] hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  {SCHOOL_INFO.admissionsPhone}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <AdmissionsEnquiryForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQs Accordion */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7D3E]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
              Practical answers for prospective families
            </h2>
          </Reveal>
          <Accordion items={ADMISSIONS_FAQS} />
        </div>
      </section>
    </div>
  );
}

