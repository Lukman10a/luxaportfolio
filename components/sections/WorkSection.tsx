"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../constants/data";

export const WorkSection = () => {
  return (
    <section id="work" className="py-24 px-6 md:px-12 bg-[#080810]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <h3 className="text-[#7B5CFA] font-mono text-[11px] uppercase tracking-[0.12em] mb-4">
              Engineering in Production
            </h3>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-2 font-display">
              Systems built to ship.
            </h2>
            <p className="text-[#7B5CFA] italic text-xl">Built to scale.</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {PROJECTS.map((proj, i) => (
            <motion.div
              key={proj.id}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i % 2 !== 0 ? 0.2 : 0 }}
              className={`group cursor-pointer block ${i % 2 !== 0 ? "md:mt-16" : ""}`}
            >
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] relative mb-6">
                {/* Image Placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#161625] to-[#0F0F1A] transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-center justify-center opacity-10 font-mono text-4xl font-bold text-white uppercase tracking-widest pointer-events-none">
                  {proj.name}
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none">
                  <div className="bg-[#080810]/80 backdrop-blur-md px-3 py-1 rounded-md text-[#F0F0FF] font-mono text-xs border border-[rgba(255,255,255,0.1)]">
                    {proj.year}
                  </div>
                  <div className="bg-[#080810]/80 backdrop-blur-md px-3 py-1 rounded-md text-green-400 font-mono text-xs border border-green-500/20 flex items-center gap-2">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
                    </span>{" "}
                    LIVE
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 relative">
                <div className="flex items-center gap-3">
                  <span className="text-[#8888AA] font-mono text-[11px] tracking-wider">
                    {proj.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white group-hover:text-[#7B5CFA] transition-colors flex items-center justify-between">
                  {proj.name}
                  <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#7B5CFA]" />
                </h3>
                <p className="text-[#8888AA] text-[15px] mb-3">
                  {proj.description}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {proj.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 bg-[#161625] border border-[rgba(255,255,255,0.05)] rounded-full text-[12px] font-mono text-[#8888AA]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row flex-wrap justify-between sm:justify-center lg:gap-24 gap-8 mt-24 border-t border-b border-[rgba(255,255,255,0.06)] py-12"
        >
          {[
            { val: "4+", l: "Live Products" },
            { val: "100%", l: "On-Time Delivery" },
            { val: "0", l: "Abandoned Projects" },
          ].map((st, i) => (
            <div
              key={i}
              className="flex flex-col flex-1 sm:flex-none items-center sm:items-start text-center sm:text-left"
            >
              <span className="text-4xl md:text-5xl font-mono font-bold text-[#F0C060] mb-2">
                {st.val}
              </span>
              <span className="text-[#8888AA] font-mono tracking-wider text-[12px] uppercase">
                {st.l}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
