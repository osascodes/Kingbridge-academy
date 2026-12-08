import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore photography from Kingsbridge Academy across campus courtyards, laboratories, Early Years classrooms, and student life.",
};

export default function GalleryPage() {
  return (
    <div className="bg-white text-[#101D3A]">
      <PageHeader
        eyebrow="Campus Life in Photographs"
        title={
          <>
            Moments of Focus,{" "}
            <span className="italic font-normal text-[#E2C686]">
              Warmth &amp; Pride
            </span>
          </>
        }
        description="Browse daily scenes from our Lekki Phase 1 campus—click any photograph to inspect it in full detail."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <GalleryClient />
        </div>
      </section>
    </div>
  );
}

