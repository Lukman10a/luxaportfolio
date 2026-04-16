import React from "react";
import { CustomCursor } from "@/components/CustomCursor";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CaseStudiesHeroSection } from "@/components/sections/CaseStudiesHeroSection";
import { InteractiveCaseStudyGrid } from "@/components/sections/InteractiveCaseStudyGrid";
import { CaseStudyDetailModal } from "@/components/CaseStudyDetailModal";

export const metadata = {
  title: "Case Studies | LUXA",
  description:
    "Explore our detailed engineering case studies with metrics and impact.",
};

export default function CaseStudiesPage() {
  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      <CustomCursor />
      <Nav />
      <CaseStudiesHeroSection />
      <InteractiveCaseStudyGrid />
      <Footer />
    </div>
  );
}
