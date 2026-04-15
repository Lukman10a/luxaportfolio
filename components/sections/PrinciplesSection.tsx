"use client";

import { motion } from "framer-motion";

export const PrinciplesSection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#080810]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-2 font-display">
            What we stand for.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.06)] rounded-2xl overflow-hidden">
          {[
            {
              n: "01",
              t: "No Middlemen",
              d: "You speak directly to the engineers building your product. Less translation, faster shipping.",
            },
            {
              n: "02",
              t: "Pixel-Perfect Precision",
              d: "We treat UI and Code equally. A robust backend deserves a beautiful, intuitive frontend interface.",
            },
            {
              n: "03",
              t: "Built for Handoff",
              d: "We write clean, documented code and set up pipelines so your internal team can take over seamlessly.",
            },
            {
              n: "04",
              t: "Honest Pricing",
              d: "Flat rates, clear milestones, zero surprise un-billed hours. We scope accurately upfront.",
            },
          ].map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#080810] p-8 md:p-12 group relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-transparent transition-colors group-hover:bg-[#7B5CFA]" />
              <span className="text-[#7B5CFA] font-mono text-xl mb-4 block">
                {p.n}
              </span>
              <h4 className="text-2xl font-bold text-white mb-3">{p.t}</h4>
              <p className="text-[#8888AA] leading-relaxed">{p.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
