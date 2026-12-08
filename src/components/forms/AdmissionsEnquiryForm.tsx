"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";

const admissionsSchema = z.object({
  parentName: z.string().min(3, "Please enter parent or guardian full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid Nigerian or international phone number"),
  childName: z.string().min(2, "Please enter the prospective scholar's name"),
  entryLevel: z.enum(["nursery", "primary", "secondary"], {
    message: "Please select an academic division",
  }),
  targetYearGroup: z.string().min(2, "Please specify target class or year group"),
  entryTerm: z.string().min(2, "Please select preferred entry session"),
  tourRequested: z.boolean(),
  notes: z.string().optional(),
});

type AdmissionsFormValues = z.infer<typeof admissionsSchema>;

export function AdmissionsEnquiryForm() {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<AdmissionsFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdmissionsFormValues>({
    resolver: zodResolver(admissionsSchema),
    defaultValues: {
      entryLevel: "primary",
      entryTerm: "September 2026 / 2027",
      tourRequested: true,
    },
  });

  const onSubmit = async (data: AdmissionsFormValues) => {
    // Strictly frontend-only simulation: compute deterministic reference ID without server requests
    await new Promise((resolve) => setTimeout(resolve, 350));
    const seed = `${data.parentName}-${data.childName}-${data.phone}`;
    let hash = 0;
    for (let i = 0; i < seed.length; i += 1) {
      hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
    }
    const refCode = `IHS-2026-${1000 + Math.abs(hash)}`;
    setSubmittedData(data);
    setSubmittedRef(refCode);
  };

  if (submittedRef && submittedData) {
    return (
      <div className="rounded-[2rem] border border-[#C6A15B]/60 bg-white p-8 sm:p-10 shadow-lg">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#101D3A] text-[#D8B979]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-3xl font-semibold text-[#101D3A]">
          Admissions Enquiry Recorded
        </h3>
        <p className="mt-2 text-sm text-[#5B667E]">
          Reference ID:{" "}
          <span className="font-semibold text-[#101D3A]">{submittedRef}</span>
        </p>
        <p className="mt-4 text-base leading-relaxed text-[#2D3952]">
          Thank you, <span className="font-semibold">{submittedData.parentName}</span>.
          We have prepared your enquiry dossier for{" "}
          <span className="font-semibold">{submittedData.childName}</span> (
          {submittedData.targetYearGroup}, {submittedData.entryTerm}).
        </p>
        <div className="mt-5 rounded-2xl bg-[#F5F6F8] p-4 text-xs leading-relaxed text-[#5B667E]">
          Our Admissions Registry responds within one working day to confirm your{" "}
          {submittedData.tourRequested ? "Lekki campus tour slot and " : ""}
          assessment schedule. For urgent assistance, call{" "}
          <span className="font-semibold text-[#101D3A]">+234 (0) 809 476 5648</span>.
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setSubmittedData(null);
            reset();
          }}
          className="mt-6 inline-flex items-center rounded-full bg-[#101D3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#18294F]"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[2rem] border border-[#E2E6EF] bg-white p-6 sm:p-10 shadow-lg shadow-[#101D3A]/[0.04] space-y-5"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E7D3E]">
          2026 / 2027 Application Enquiry
        </p>
        <h3 className="mt-1 font-display text-3xl font-semibold text-[#101D3A]">
          Begin Your Child&apos;s Admissions Dossier
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="parentName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
          >
            Parent / Guardian Name *
          </label>
          <input
            id="parentName"
            type="text"
            placeholder="e.g., Mrs. Adebola Ogunleye"
            {...register("parentName")}
            className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none transition-colors focus:border-[#101D3A] focus:bg-white"
          />
          {errors.parentName && (
            <p className="mt-1 text-xs text-red-600">{errors.parentName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
          >
            Telephone / WhatsApp *
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="e.g., +234 803 123 4567"
            {...register("phone")}
            className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none transition-colors focus:border-[#101D3A] focus:bg-white"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            placeholder="parent@example.com"
            {...register("email")}
            className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none transition-colors focus:border-[#101D3A] focus:bg-white"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="childName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
          >
            Prospective Scholar&apos;s Name *
          </label>
          <input
            id="childName"
            type="text"
            placeholder="e.g., Toluwanimi Ogunleye"
            {...register("childName")}
            className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none transition-colors focus:border-[#101D3A] focus:bg-white"
          />
          {errors.childName && (
            <p className="mt-1 text-xs text-red-600">{errors.childName.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label
            htmlFor="entryLevel"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
          >
            Division *
          </label>
          <select
            id="entryLevel"
            {...register("entryLevel")}
            className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none transition-colors focus:border-[#101D3A] focus:bg-white"
          >
            <option value="nursery">Nursery &amp; Early Years</option>
            <option value="primary">Primary School</option>
            <option value="secondary">Secondary College</option>
          </select>
          {errors.entryLevel && (
            <p className="mt-1 text-xs text-red-600">{errors.entryLevel.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="targetYearGroup"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
          >
            Target Class *
          </label>
          <input
            id="targetYearGroup"
            type="text"
            placeholder="e.g., Reception, Year 4, JSS 1"
            {...register("targetYearGroup")}
            className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none transition-colors focus:border-[#101D3A] focus:bg-white"
          />
          {errors.targetYearGroup && (
            <p className="mt-1 text-xs text-red-600">
              {errors.targetYearGroup.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="entryTerm"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
          >
            Entry Session *
          </label>
          <select
            id="entryTerm"
            {...register("entryTerm")}
            className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none transition-colors focus:border-[#101D3A] focus:bg-white"
          >
            <option value="September 2026 / 2027">September 2026 / 2027</option>
            <option value="January 2027 (Mid-Year)">January 2027 (Mid-Year)</option>
            <option value="September 2027 / 2028">September 2027 / 2028</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
        >
          Additional Notes or Interests (Optional)
        </label>
        <textarea
          id="notes"
          rows={3}
          placeholder="Tell us about your child's current school, interests, or preferred tour day..."
          {...register("notes")}
          className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none transition-colors focus:border-[#101D3A] focus:bg-white"
        />
      </div>

      <label className="flex items-center gap-3 text-sm text-[#2D3952] cursor-pointer">
        <input
          type="checkbox"
          {...register("tourRequested")}
          className="h-4 w-4 rounded border-[#CBD2E0] accent-[#101D3A]"
        />
        <span>I would like to schedule a private tour of the Lekki Phase 1 campus</span>
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#101D3A] px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#18294F] disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-[#D8B979]" />
        <span>{isSubmitting ? "Preparing Dossier..." : "Submit Admissions Enquiry"}</span>
      </button>
    </form>
  );
}

