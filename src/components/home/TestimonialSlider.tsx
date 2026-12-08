"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TESTIMONIALS } from "@/data/schoolData";

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="relative rounded-[2.25rem] border border-[#E2E6EF] bg-white px-6 py-10 sm:px-14 sm:py-14 shadow-xl shadow-[#101D3A]/[0.04]">
        <div className="mb-6 flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#101D3A] text-[#D8B979]">
            <Quote className="h-5 w-5" />
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E7D3E]">
            0{index + 1} / 0{TESTIMONIALS.length}
          </span>
        </div>

        <div className="min-h-[160px] sm:min-h-[135px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <p className="font-display text-2xl sm:text-3xl italic leading-snug text-[#101D3A]">
                &ldquo;{current.quote}&rdquo;
              </p>
              <footer className="mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-[#ECEEF3] pt-5">
                <div>
                  <cite className="not-italic block text-base font-semibold text-[#101D3A]">
                    {current.parentName}
                  </cite>
                  <span className="text-sm text-[#5B667E]">
                    {current.relation} · {current.location}
                  </span>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2" role="tablist" aria-label="Parent testimonials">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`View testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-8 bg-[#101D3A]"
                    : "w-2.5 bg-[#D4DAE6] hover:bg-[#C6A15B]"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDE1EA] bg-white text-[#101D3A] transition-colors hover:border-[#101D3A] hover:bg-[#101D3A] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDE1EA] bg-white text-[#101D3A] transition-colors hover:border-[#101D3A] hover:bg-[#101D3A] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

