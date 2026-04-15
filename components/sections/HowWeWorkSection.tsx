"use client";

import { motion } from "framer-motion";

export const HowWeWorkSection = () => {
  return (
    <section
      id="how-we-work"
      className="py-24 px-6 md:px-12 bg-[#080810] border-t border-[rgba(255,255,255,0.04)]"
    >
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-[#7B5CFA] font-mono text-[11px] uppercase tracking-[0.12em] mb-4">
            How we work
          </h3>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-16 max-w-2xl font-display">
            Simple process. Exceptional output.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: "01",
              title: "Audit & Align",
              desc: "We map your stack, strip assumptions, and deliver a zero-ambiguity scope in week one.",
            },
            {
              num: "02",
              title: "Engineer & Ship",
              desc: "Short cycles, direct access to engineers, working software every week. No status decks.",
            },
            {
              num: "03",
              title: "Hand Off & Scale",
              desc: "CI/CD, full documentation, clean ownership transfer. No lock-in, ever.",
            },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl p-8 relative overflow-hidden group hover:-translate-y-2 hover:border-[rgba(123,92,250,0.3)] transition-all duration-300"
            >
              <span className="absolute -top-6 -left-2 text-[120px] font-bold text-[#161625] leading-none select-none mix-blend-screen pointer-events-none">
                {step.num}
              </span>
              <div className="relative z-10 pt-16">
                <h4 className="text-xl font-bold text-white mb-4">
                  {step.title}
                </h4>
                <p className="text-[#8888AA] text-[15px] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
