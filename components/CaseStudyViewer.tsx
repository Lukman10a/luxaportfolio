"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/constants/data";

interface ExpandedCaseStudy {
  id: string;
  name: string;
  description: string;
  category: string;
  year: string;
  stack: string[];
  challenge: string;
  solution: string;
  results: { metric1: string; metric2: string; metric3: string };
}

export const CaseStudyViewer = () => {
  const [selectedStudy, setSelectedStudy] = useState<ExpandedCaseStudy | null>(
    null,
  );

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {CASE_STUDIES.map((study, i) => (
          <motion.div
            key={study.id}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i % 2 !== 0 ? 0.2 : 0 }}
            onClick={() => setSelectedStudy(study as ExpandedCaseStudy)}
            className="group cursor-pointer"
          >
            <div className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl overflow-hidden hover:border-[#7B5CFA]/50 transition-all duration-300 transform hover:scale-[1.02]">
              {/* Image */}
              <div className="w-full aspect-[4/3] bg-gradient-to-br from-[#161625] to-[#0F0F1A] p-8 flex items-center justify-center relative overflow-hidden group-hover:bg-gradient-to-br group-hover:from-[#7B5CFA]/20 group-hover:to-[#0F0F1A] transition-all duration-500">
                <div className="absolute inset-0 opacity-10 font-mono text-6xl font-bold text-white uppercase tracking-widest pointer-events-none">
                  {study.name.split(" ")[0]}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F1A] via-transparent pointer-events-none" />

                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: i * 0.1 + 0.2 }}
                  className="relative z-10 text-center"
                >
                  <div className="text-5xl font-bold text-[#7B5CFA] mb-2">
                    {study.results.metric1}
                  </div>
                  <p className="text-[#8888AA] text-sm">Primary Result</p>
                </motion.div>
              </div>

              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[#8888AA] font-mono text-[11px] tracking-wider uppercase">
                    {study.category}
                  </span>
                  <span className="text-[#8888AA] font-mono text-xs">
                    {study.year}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#7B5CFA] transition-colors flex items-center justify-between">
                  {study.name}
                  <motion.div className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                    <ArrowUpRight className="w-5 h-5 text-[#7B5CFA]" />
                  </motion.div>
                </h3>

                <p className="text-[#8888AA] text-[15px] leading-relaxed mb-6">
                  {study.description}
                </p>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-2 mb-6 py-4 border-t border-b border-[rgba(255,255,255,0.06)]">
                  <div>
                    <p className="text-[#7B5CFA] font-bold text-sm">
                      {study.results.metric1}
                    </p>
                    <p className="text-[#8888AA] text-xs">Result 1</p>
                  </div>
                  <div>
                    <p className="text-[#7B5CFA] font-bold text-sm">
                      {study.results.metric2}
                    </p>
                    <p className="text-[#8888AA] text-xs">Result 2</p>
                  </div>
                  <div>
                    <p className="text-[#7B5CFA] font-bold text-sm">
                      {study.results.metric3}
                    </p>
                    <p className="text-[#8888AA] text-xs">Result 3</p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex gap-2 flex-wrap">
                  {study.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-[#161625] border border-[rgba(255,255,255,0.05)] rounded-full text-[12px] font-mono text-[#8888AA]"
                    >
                      {tech}
                    </span>
                  ))}
                  {study.stack.length > 3 && (
                    <span className="px-2.5 py-1 bg-[#7B5CFA]/10 border border-[#7B5CFA]/30 rounded-full text-[12px] font-mono text-[#7B5CFA]">
                      +{study.stack.length - 3}
                    </span>
                  )}
                </div>

                <p className="text-[#7B5CFA] text-xs mt-4 font-semibold">
                  Click to see full case study →
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStudy(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedStudy(null)}
                className="sticky top-6 right-6 float-right z-10 p-2 hover:bg-[#161625] rounded-lg transition-colors bg-[#0F0F1A]"
              >
                <X className="w-6 h-6 text-[#8888AA]" />
              </button>

              {/* Header */}
              <div className="bg-gradient-to-br from-[#161625] to-[#0F0F1A] p-8 border-b border-[rgba(255,255,255,0.06)]">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-[#8888AA] font-mono text-xs uppercase tracking-wider mb-2">
                      {selectedStudy.category} • {selectedStudy.year}
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                      {selectedStudy.name}
                    </h2>
                  </div>
                </div>
                <p className="text-[#8888AA] text-lg">
                  {selectedStudy.description}
                </p>
              </div>

              {/* Content */}
              <div className="p-8 space-y-8">
                {/* Challenge */}
                <div>
                  <h3 className="text-xl font-bold text-[#7B5CFA] mb-4">
                    🎯 The Challenge
                  </h3>
                  <p className="text-[#8888AA] leading-relaxed">
                    {selectedStudy.challenge}
                  </p>
                </div>

                {/* Solution */}
                <div>
                  <h3 className="text-xl font-bold text-[#7B5CFA] mb-4">
                    💡 Our Solution
                  </h3>
                  <p className="text-[#8888AA] leading-relaxed">
                    {selectedStudy.solution}
                  </p>
                </div>

                {/* Results Grid */}
                <div>
                  <h3 className="text-xl font-bold text-[#7B5CFA] mb-4">
                    📊 Results
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Object.entries(selectedStudy.results).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="bg-gradient-to-br from-[#7B5CFA]/10 to-transparent border border-[#7B5CFA]/30 rounded-lg p-6 text-center hover:border-[#7B5CFA]/60 transition-all"
                        >
                          <p className="text-3xl font-bold text-[#7B5CFA] mb-2">
                            {value}
                          </p>
                          <p className="text-[#8888AA] text-sm">
                            Measurable Impact
                          </p>
                        </div>
                      ),
                    )}
                  </div>
                </div>

                {/* Tech Stack */}
                <div>
                  <h3 className="text-xl font-bold text-[#7B5CFA] mb-4">
                    🛠️ Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedStudy.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-[#161625] border border-[#7B5CFA]/30 rounded-lg text-sm font-semibold text-white hover:border-[#7B5CFA] transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-8 border-t border-[rgba(255,255,255,0.06)]">
                  <a
                    href="/#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#7B5CFA] text-white rounded-full font-semibold hover:scale-105 transition-transform"
                  >
                    Start Your Project
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
