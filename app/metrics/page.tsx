import React from "react";
import { CustomCursor } from "@/components/CustomCursor";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MetricsHeroSection } from "@/components/sections/MetricsHeroSection";
import { PerformanceMetricsDashboard } from "@/components/sections/PerformanceMetricsDashboard";
import { SocialProofSection } from "@/components/sections/SocialProofSection";

export const metadata = {
  title: "Metrics & Impact | LUXA",
  description:
    "Our performance metrics, client testimonials, and measurable impact.",
};

export default function MetricsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      <CustomCursor />
      <Nav />
      <MetricsHeroSection />
      <SocialProofSection />
      <PerformanceMetricsDashboard />
      <Footer />
    </div>
  );
}
