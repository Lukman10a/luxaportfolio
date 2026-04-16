import React from "react";
import { CustomCursor } from "@/components/CustomCursor";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { RecommendationQuizSection } from "@/components/sections/RecommendationQuizSection";

export const metadata = {
  title: "Find Your Perfect Fit | LUXA",
  description:
    "Personalized project recommendations based on your needs and goals.",
};

export default function RecommendationPage() {
  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      <CustomCursor />
      <Nav />
      <RecommendationQuizSection />
      <Footer />
    </div>
  );
}
