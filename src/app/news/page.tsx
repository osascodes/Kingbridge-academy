import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { NewsClient } from "@/components/news/NewsClient";

export const metadata: Metadata = {
  title: "News & Events",
  description:
    "Academic honours, campus announcements, term calendar dates, and community stories from Kingsbridge Academy.",
};

export default function NewsPage() {
  return (
    <div className="bg-white text-[#101D3A]">
      <PageHeader
        eyebrow="The Kingsbridge Journal & Calendar"
        title={
          <>
            News, Honours &amp;{" "}
            <span className="italic font-normal text-[#E2C686]">
              Forthcoming Events
            </span>
          </>
        }
        description="Read recent dispatches from our classrooms, laboratories, and sports grounds, and mark key admissions and cultural dates."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "News & Events" }]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <NewsClient />
        </div>
      </section>
    </div>
  );
}

