"use client";

import { motion } from "framer-motion";

export const EngineeringPhilosophySection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#080810]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-display mb-6">
            Engineering Philosophy
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "Ship Fast, Break Nothing",
              description:
                "We iterate rapidly with automated testing and monitoring. Feature velocity without compromising stability.",
            },
            {
              title: "Code is Communication",
              description:
                "We write for readability first. Clean, well-documented code reduces friction for teams.",
            },
            {
              title: "Metrics Over Opinions",
              description:
                "Every decision backed by data. Performance metrics, user behavior, and business impact guide our work.",
            },
            {
              title: "Scalability by Design",
              description:
                "We architect for 10x growth from day one. No rewrites, no tech debt accumulation.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl p-8 hover:border-[#7B5CFA]/50 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-[#8888AA] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
