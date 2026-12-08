"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";

const contactSchema = z.object({
  fullName: z.string().min(3, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  subject: z.enum(
    ["Admissions & Campus Tour", "General Enquiry", "Academic Department", "Careers"],
    { message: "Please choose an enquiry topic" }
  ),
  message: z
    .string()
    .min(12, "Please write a brief message (at least 12 characters)"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [sentName, setSentName] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      subject: "Admissions & Campus Tour",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Strictly frontend-only form feedback
    await new Promise((resolve) => setTimeout(resolve, 300));
    setSentName(data.fullName);
  };

  if (sentName) {
    return (
      <div className="rounded-[2rem] border border-[#C6A15B]/60 bg-white p-8 sm:p-10 shadow-lg">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#101D3A] text-[#D8B979]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-3xl font-semibold text-[#101D3A]">
          Message Received
        </h3>
        <p className="mt-3 text-base leading-relaxed text-[#5B667E]">
          Thank you, <span className="font-semibold text-[#101D3A]">{sentName}</span>.
          Your message has been logged in our front-desk enquiry preview. For immediate
          assistance in Lagos, please call{" "}
          <span className="font-semibold text-[#101D3A]">+234 (0) 809 476 5642</span>{" "}
          or message us on WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => {
            setSentName(null);
            reset();
          }}
          className="mt-6 rounded-full bg-[#101D3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#18294F]"
        >
          Send Another Message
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
          Write to Us
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-[#101D3A]">
          Send a Message to Our Campus Office
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your full name"
            {...register("fullName")}
            className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none focus:border-[#101D3A] focus:bg-white"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
          >
            Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            placeholder="+234 809 000 0000"
            {...register("phone")}
            className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none focus:border-[#101D3A] focus:bg-white"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
            className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none focus:border-[#101D3A] focus:bg-white"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
          >
            Department *
          </label>
          <select
            id="contact-subject"
            {...register("subject")}
            className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none focus:border-[#101D3A] focus:bg-white"
          >
            <option value="Admissions & Campus Tour">Admissions &amp; Campus Tour</option>
            <option value="General Enquiry">General Enquiry</option>
            <option value="Academic Department">Academic Department</option>
            <option value="Careers">Careers &amp; Faculty</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-[#2D3952] mb-1.5"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="How may our campus office assist your family?"
          {...register("message")}
          className="w-full rounded-xl border border-[#DDE1EA] bg-[#F5F6F8]/50 px-4 py-3 text-sm text-[#101D3A] outline-none focus:border-[#101D3A] focus:bg-white"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#101D3A] px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#18294F] disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-[#D8B979]" />
        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}

