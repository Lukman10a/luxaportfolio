"use client";

import { motion } from "framer-motion";
import { SERVICES } from "../../constants/data";

export const ServicesSection = () => {
  return (
    <section
      id="services"
      className="py-24 px-6 md:px-12 bg-[#080810] relative"
    >
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-[#7B5CFA] font-mono text-[11px] uppercase tracking-[0.12em] mb-4">
            Services
          </h3>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 font-display">
            Built for the modern era.
          </h2>
          <p className="text-[#8888AA] text-lg max-w-xl">
            A full-service suite covering every layer of your product — from
            strategy to deployment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((srv, i) => (
            <motion.div
              key={srv.id}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl p-8 transition-all duration-300 hover:border-[#7B5CFA]/50 hover:-translate-y-[6px]"
            >
              <div className="absolute inset-0 bg-[#7B5CFA]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none blur-xl" />
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div className="w-12 h-12 bg-[#161625] rounded-xl flex items-center justify-center border border-[rgba(255,255,255,0.05)] text-[#7B5CFA]">
                    {srv.icon}
                  </div>
                  {srv.featured && (
                    <span className="px-3 py-1 rounded-full bg-[#F0C060]/10 border border-[#F0C060]/20 text-[#F0C060] font-mono text-[10px] uppercase tracking-wider">
                      Featured
                    </span>
                  )}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">
                  {srv.title}
                </h4>
                <p className="text-[#8888AA] text-[15px] leading-relaxed">
                  {srv.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
