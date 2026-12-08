import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, MapPin, User } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/schoolData";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div className="bg-white text-[#101D3A]">
      <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-12 pb-20">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7D3E] hover:text-[#101D3A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to News &amp; Events</span>
        </Link>

        <Reveal>
        <header className="mt-6">
          <span className="inline-block rounded-full bg-[#F5F6F8] px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7D3E]">
            {article.category}
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-semibold leading-tight text-[#101D3A]">
            {article.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-[#5B667E] border-y border-[#ECEEF3] py-3.5">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#C6A15B]" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#C6A15B]" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#C6A15B]" />
              {article.readTime}
            </span>
          </div>
        </header>
        </Reveal>

        <Reveal delay={0.1}>
        <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-[2rem] shadow-lg">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
        </Reveal>

        {article.eventMeta && (
          <div className="mt-8 rounded-3xl bg-[#101D3A] p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B979]">
                Key Date &amp; Venue
              </p>
              <p className="mt-1 font-display text-2xl font-semibold">
                {article.eventMeta.dateLabel}
              </p>
              <p className="mt-1 text-xs text-white/75 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" />
                {article.eventMeta.time} · {article.eventMeta.venue}
              </p>
            </div>
            <Link
              href="/admissions"
              className="rounded-full bg-[#C6A15B] px-5 py-2.5 text-xs font-semibold text-[#091226] hover:bg-[#D8B979] self-start sm:self-center"
            >
              Register Interest
            </Link>
          </div>
        )}

        <Reveal delay={0.15}>
        <div className="mt-8 space-y-5 text-base sm:text-lg leading-relaxed text-[#2D3952]">
          {article.content.map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>
        </Reveal>

        {/* Related Dispatches */}
        <Reveal delay={0.2}>
        <section className="mt-16 pt-10 border-t border-[#ECEEF3]">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101D3A] mb-6">
            More from the Kingsbridge Journal
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="group rounded-3xl border border-[#E2E6EF] bg-[#F5F6F8]/60 p-6 transition-all hover:bg-white hover:shadow-md"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7D3E]">
                  {item.category} · {item.date}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#101D3A] group-hover:text-[#9E7D3E] transition-colors">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
        </Reveal>
      </article>
    </div>
  );
}

