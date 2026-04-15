"use client";

import { motion } from "framer-motion";

export const ProcessTimelineSection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#080810] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#7B5CFA]/30 to-transparent" />
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h3 className="text-[#7B5CFA] font-mono text-[11px] uppercase tracking-[0.12em] mb-4">
            Our Process
          </h3>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white inline-block font-display">
            From first idea to live in production.
          </h2>
        </motion.div>

        <div className="relative">
          {/* Desktop Line Connectors */}
          <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[1px] border-t border-dashed border-[#8888AA]/20 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10 w-full">
            {[
              { n: "01", t: "Discover", m: "Map specs and fix scope." },
              { n: "02", t: "Design", m: "Pixel-perfect architecture." },
              { n: "03", t: "Build", m: "Ship code cleanly." },
              { n: "04", t: "Scale", m: "Zero-downtime deployment." },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="flex flex-col items-center text-center relative"
              >
                <div className="w-14 h-14 rounded-full bg-[#161625] border border-[#7B5CFA]/30 flex items-center justify-center font-mono text-[#7B5CFA] font-bold text-lg mb-6 shadow-[0_0_15px_rgba(123,92,250,0.15)] z-10 ring-8 ring-[#080810]">
                  {step.n}
                </div>
                <h4 className="text-white font-bold text-xl mb-3">{step.t}</h4>
                <p className="text-[#8888AA] text-[14px]">{step.m}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
