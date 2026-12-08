"use client";

import React, { useState } from "react";
import { Calendar } from "lucide-react";
import { CLUB_ACTIVITIES } from "@/data/schoolData";

const CATEGORIES = [
  "All",
  "STEM & Debate",
  "Arts & Culture",
  "Sports & Athletics",
  "Leadership & Service",
] as const;

export function ClubsShowcase() {
  const [selected, setSelected] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    selected === "All"
      ? CLUB_ACTIVITIES
      : CLUB_ACTIVITIES.filter((c) => c.category === selected);

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2.5 mb-8"
        role="tablist"
        aria-label="Filter clubs by category"
      >
        {CATEGORIES.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                active
                  ? "bg-[#101D3A] text-white shadow-sm"
                  : "border border-[#DDE1EA] bg-white text-[#2D3952] hover:border-[#C6A15B]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((club) => (
          <article
            key={club.id}
            className="flex flex-col justify-between rounded-3xl border border-[#E2E6EF] bg-white p-7 shadow-sm transition-all hover:border-[#C6A15B]/70 hover:shadow-md"
          >
            <div>
              <span className="inline-block rounded-full bg-[#F5F6F8] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#9E7D3E]">
                {club.category}
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#101D3A]">
                {club.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5B667E]">
                {club.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#ECEEF3] flex items-center gap-2 text-xs font-semibold text-[#101D3A]">
              <Calendar className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span>{club.schedule}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

