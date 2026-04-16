"use client";

import React from "react";
import { CustomCursor } from "../components/CustomCursor";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { HeroSection } from "../components/sections/HeroSection";
import { HowWeWorkSection } from "../components/sections/HowWeWorkSection";
import { ServicesSection } from "../components/sections/ServicesSection";
import { ProcessTimelineSection } from "../components/sections/ProcessTimelineSection";
import { WorkSection } from "../components/sections/WorkSection";
import { AboutSection } from "../components/sections/AboutSection";
import { PrinciplesSection } from "../components/sections/PrinciplesSection";
import { ContactSection } from "../components/sections/ContactSection";
import { SocialProofSection } from "../components/sections/SocialProofSection";

export default function Page() {
  return (
    <div className="relative min-h-screen selection:bg-primary-accent/50 selection:text-white overflow-hidden font-sans">
      <CustomCursor />
      <Nav />
      <HeroSection />
      <HowWeWorkSection />
      <ServicesSection />
      <ProcessTimelineSection />
      <WorkSection />
      <SocialProofSection />
      <AboutSection />
      <PrinciplesSection />
      <ContactSection />
      <Footer />

      {/* Global CSS overrides */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `,
        }}
      />
    </div>
  );
}
