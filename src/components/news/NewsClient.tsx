"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import { NEWS_ARTICLES, UPCOMING_EVENTS } from "@/data/schoolData";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

const NEWS_CATEGORIES = [
  "All",
  "Academics",
  "Campus Life",
  "Admissions",
  "Sports & Arts",
  "Community",
] as const;

export function NewsClient() {
  const [category, setCategory] =
    useState<(typeof NEWS_CATEGORIES)[number]>("All");

  const featured = NEWS_ARTICLES.find((a) => a.featured) ?? NEWS_ARTICLES[0];
  const filteredArticles =
    category === "All"
      ? NEWS_ARTICLES.filter((a) => a.slug !== featured.slug)
      : NEWS_ARTICLES.filter((a) => a.category === category);

  return (
    <div className="space-y-16">
      {/* Featured Lead Story */}
      {category === "All" && (
        <Reveal>
        <article className="overflow-hidden rounded-[2.5rem] border border-[#E2E6EF] bg-[#F5F6F8]/70 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] h-full">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <span className="absolute top-5 left-5 rounded-full bg-[#C6A15B] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#091226]">
                Featured Story
              </span>
            </div>
            <div className="lg:col-span-6 p-7 sm:p-11">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7D3E]">
                <span>{featured.category}</span>
                <span>·</span>
                <span className="text-[#5B667E]">{featured.date}</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#101D3A]">
                {featured.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5B667E]">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex items-center justify-between pt-5 border-t border-[#E2E6EF]">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#5B667E]">
                  <Clock className="h-3.5 w-3.5 text-[#9E7D3E]" />
                  {featured.readTime}
                </span>
                <Link
                  href={`/news/${featured.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#101D3A] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#18294F]"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-4 w-4 text-[#D8B979]" />
                </Link>
              </div>
            </div>
          </div>
        </article>
              </StaggerItem>
        </Reveal>
      )}

      {/* Filter Tabs + Grid + Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8">
          <div
            className="flex flex-wrap items-center gap-2 mb-8"
            role="tablist"
            aria-label="News category filters"
          >
            {NEWS_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#101D3A] text-white"
                      : "border border-[#DDE1EA] bg-white text-[#2D3952] hover:border-[#C6A15B]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredArticles.map((article) => (
              <StaggerItem key={article.slug}>
              <article
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E2E6EF] bg-white shadow-sm transition-all hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 35vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7D3E]">
                    {article.category} · {article.date}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#101D3A] group-hover:text-[#9E7D3E] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B667E]">
                    {article.excerpt}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href={`/news/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101D3A]"
                    >
                      <span>Read Story</span>
                      <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
                    </Link>
                  </div>
                </div>
              </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Upcoming Events Column */}
        <aside className="lg:col-span-4 rounded-[2rem] bg-[#101D3A] p-7 text-white">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B979]">
            <Calendar className="h-4 w-4" />
            <span>Term Calendar Highlights</span>
          </div>
          <h3 className="mt-2 font-display text-3xl font-semibold">
            Upcoming Events
          </h3>

          <div className="mt-6 space-y-5">
            {UPCOMING_EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="flex items-start gap-4 border-b border-white/10 pb-5 last:border-none last:pb-0"
              >
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#C6A15B] text-[#091226]">
                  <span className="font-display text-xl font-bold leading-none">
                    {ev.day}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    {ev.month}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D8B979]">
                    {ev.category}
                  </span>
                  <h4 className="mt-0.5 font-display text-lg font-semibold leading-snug">
                    {ev.title}
                  </h4>
                  <p className="mt-1 text-xs text-white/70 flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-[#C6A15B] shrink-0" />
                    <span>
                      {ev.time} · {ev.location}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

