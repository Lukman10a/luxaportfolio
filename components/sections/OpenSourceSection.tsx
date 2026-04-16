"use client";

import { motion } from "framer-motion";

export const OpenSourceSection = () => {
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
            Open Source Contributions
          </h2>
          <p className="text-[#8888AA] text-lg max-w-2xl">
            Giving back to the community. Active maintainers of critical
            infrastructure projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "react-performance-toolkit",
              stars: "2.3k",
              description: "Utilities for optimizing React app performance.",
              language: "TypeScript",
            },
            {
              name: "nextjs-cache-optimizer",
              stars: "1.8k",
              description:
                "Advanced caching strategies for Next.js applications.",
              language: "TypeScript",
            },
            {
              name: "devops-automation",
              stars: "1.2k",
              description: "Open-source DevOps automation and CI/CD templates.",
              language: "Python",
            },
          ].map((project, i) => (
            <motion.a
              key={project.name}
              href="#"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6 hover:border-[#7B5CFA]/50 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-bold text-white group-hover:text-[#7B5CFA] transition-colors">
                  {project.name}
                </h3>
                <span className="text-[#7B5CFA] font-semibold text-sm">
                  ⭐ {project.stars}
                </span>
              </div>
              <p className="text-[#8888AA] text-sm mb-4">
                {project.description}
              </p>
              <span className="inline-block px-3 py-1 bg-[#161625] border border-[rgba(255,255,255,0.05)] rounded-full text-[12px] font-mono text-[#8888AA]">
                {project.language}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
