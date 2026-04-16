"use client";

import { motion } from "framer-motion";
import { TECH_STACK } from "@/constants/data";

export const TechStackShowcase = () => {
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
            Our Arsenal
          </h2>
          <p className="text-[#8888AA] text-lg max-w-2xl">
            Battle-tested technologies and frameworks for production-grade
            systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TECH_STACK.map((category, i) => (
            <motion.div
              key={category.category}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6 hover:border-[#7B5CFA]/50 transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-[#7B5CFA] mb-4">
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.tools.map((tool) => (
                  <div key={tool} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#7B5CFA]" />
                    <span className="text-[#8888AA] text-sm">{tool}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
