import React from "react";
import { CustomCursor } from "@/components/CustomCursor";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AboutHeroSection } from "@/components/sections/AboutHeroSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { TechStackShowcase } from "@/components/sections/TechStackShowcase";
import { EngineeringPhilosophySection } from "@/components/sections/EngineeringPhilosophySection";
import { OpenSourceSection } from "@/components/sections/OpenSourceSection";

export const metadata = {
  title: "About Us | LUXA",
  description:
    "Meet the engineers behind LUXA. Our culture, philosophy, and proven track record.",
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      <CustomCursor />
      <Nav />
      <AboutHeroSection />
      <TeamSection />
      <TechStackShowcase />
      <EngineeringPhilosophySection />
      <OpenSourceSection />
      <Footer />
    </div>
  );
}
