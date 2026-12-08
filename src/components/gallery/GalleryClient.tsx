"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { GALLERY_ITEMS } from "@/data/schoolData";

const GALLERY_CATEGORIES = [
  "All",
  "Campus",
  "Academics",
  "Student Life",
  "Sports & Arts",
  "Events",
] as const;

function getShapeClasses(shape: string) {
  switch (shape) {
    case "circle":
      return "rounded-full aspect-square";
    case "oval":
      return "rounded-[4rem] aspect-[4/3]";
    case "tall":
      return "rounded-t-[9rem] rounded-b-3xl aspect-[4/5]";
    default:
      return "rounded-3xl aspect-[4/3]";
  }
}

export function GalleryClient() {
  const [category, setCategory] =
    useState<(typeof GALLERY_CATEGORIES)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const items =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, handleNext, handlePrev]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <div>
      {/* Filter Bar */}
      <div
        className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        role="tablist"
        aria-label="Gallery category filters"
      >
        {GALLERY_CATEGORIES.map((cat) => {
          const isActive = category === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setCategory(cat);
                setActiveIndex(null);
              }}
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                isActive
                  ? "bg-[#101D3A] text-white shadow-sm"
                  : "border border-[#DDE1EA] bg-white text-[#2D3952] hover:border-[#C6A15B]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Editorial Varied Grid */}
      <motion.div
        layout={!prefersReduced}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-center"
      >
        {items.map((item, idx) => (
          <motion.figure
            layout={!prefersReduced}
            key={item.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="group"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${item.title} in lightbox`}
              className={`relative block w-full overflow-hidden border-4 border-[#F5F6F8] bg-[#101D3A] shadow-md transition-all duration-300 group-hover:shadow-xl ${getShapeClasses(
                item.shape
              )}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-[#091226]/0 transition-colors duration-300 group-hover:bg-[#091226]/30 flex items-center justify-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#101D3A] opacity-0 transition-opacity duration-300 group-hover:opacity-100 shadow-lg">
                  <Expand className="h-4 w-4" />
                </span>
              </span>
            </button>
            <figcaption className="mt-4 px-2 text-center">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7D3E]">
                {item.category}
              </span>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#101D3A]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5B667E]">
                {item.caption}
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091226]/92 p-4 sm:p-8 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#C6A15B] hover:text-[#091226] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-[#101D3A] shadow-2xl border border-white/15">
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              </div>

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B979]">
                    {activeItem.category} · {activeIndex + 1} / {items.length}
                  </span>
                  <h4 className="mt-1 font-display text-2xl sm:text-3xl font-semibold">
                    {activeItem.title}
                  </h4>
                  <p className="mt-1 text-sm text-white/75">{activeItem.caption}</p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photograph"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-[#C6A15B] hover:text-[#091226] transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photograph"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-[#C6A15B] hover:text-[#091226] transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

