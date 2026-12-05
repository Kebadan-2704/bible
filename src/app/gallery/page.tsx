import React from "react";
import { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { GalleryInteractiveSection } from "@/components/gallery/GalleryInteractiveSection";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Campus & Convocation Gallery",
  description:
    "Authentic photographs from convocations, academic seminars, sanctuary chapels, and theological publications of University of Trinity International.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <SectionHeader
          level="h1"
          badge="Institutional Archives & Life"
          title="Campus, Convocations & Publications"
          subtitle="Verified photographs of solemn convocations, modular seminar instruction, and published theological works."
        />

        <GalleryInteractiveSection />

        <div className="text-center flex flex-wrap justify-center gap-4">
          <Button href="/governance" variant="primary" icon={<ArrowRight className="w-4 h-4" />}>
            Meet Governing Council &amp; Wings
          </Button>
          <Button href="/admissions#apply" variant="gold">
            Submit Admissions Enquiry
          </Button>
        </div>
      </div>
    </div>
  );
}
