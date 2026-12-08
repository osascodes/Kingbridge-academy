import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CurvedDivider } from "@/components/ui/CurvedDivider";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  tone?: "navy" | "alabaster";
  curveFill?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  tone = "navy",
  curveFill = "#FFFFFF",
}: PageHeaderProps) {
  const isNavy = tone === "navy";

  return (
    <section
      className={`relative overflow-hidden ${
        isNavy ? "bg-[#101D3A] text-white" : "bg-[#F5F6F8] text-[#101D3A]"
      }`}
    >
      {/* Subtle architectural circular ring */}
      <div
        className={`pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border ${
          isNavy ? "border-[#C6A15B]/20" : "border-[#C6A15B]/35"
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute -left-20 bottom-10 h-56 w-56 rounded-full border ${
          isNavy ? "border-white/10" : "border-[#101D3A]/10"
        }`}
        aria-hidden="true"
      />

      <Reveal>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-12 pb-20 sm:pt-16 sm:pb-24">
          <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <ChevronRight
                    className={`h-3.5 w-3.5 ${
                      isNavy ? "text-white/40" : "text-[#5B667E]"
                    }`}
                  />
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className={`transition-colors ${
                      isNavy
                        ? "text-white/70 hover:text-[#D8B979]"
                        : "text-[#5B667E] hover:text-[#101D3A]"
                    }`}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={isNavy ? "text-[#D8B979]" : "text-[#9E7D3E]"}>
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] ${
              isNavy ? "text-[#D8B979]" : "text-[#9E7D3E]"
            }`}
          >
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08]">
            {title}
          </h1>
          <p
            className={`mt-5 text-base sm:text-lg leading-relaxed ${
              isNavy ? "text-white/80" : "text-[#5B667E]"
            }`}
          >
            {description}
          </p>
        </div>
        </div>
      </Reveal>

      <CurvedDivider
        variant="asymmetric-wave"
        fillColor={curveFill}
        bgColor={isNavy ? "#101D3A" : "#F5F6F8"}
      />
    </section>
  );
}

