"use client";

import { motion } from "framer-motion";
import { CaseStudyViewer } from "@/components/CaseStudyViewer";

export const InteractiveCaseStudyGrid = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#080810]">
      <div className="max-w-[1400px] mx-auto">
        <CaseStudyViewer />
      </div>
    </section>
  );
};
