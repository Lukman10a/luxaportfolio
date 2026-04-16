"use client";

import { motion } from "framer-motion";
import { CLIENTS, TESTIMONIALS, METRICS, ACHIEVEMENTS } from "@/constants/data";
import { Star } from "lucide-react";

export const SocialProofSection = () => {
  return (
    <section
      id="social-proof"
      className="py-24 px-6 md:px-12 bg-[#080810] relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Metrics Row */}
        <div className="mb-24">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h3 className="text-[#7B5CFA] font-mono text-[11px] uppercase tracking-[0.12em] mb-4">
              Impact & Trust
            </h3>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 font-display">
              Proven track record.
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {METRICS.map((metric, i) => (
              <motion.div
                key={metric.id}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-xl p-6 hover:border-[#7B5CFA]/50 transition-all duration-300"
              >
                <div className="mb-3">{metric.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-[#7B5CFA] mb-1">
                  {metric.value}
                </div>
                <div className="text-[#8888AA] text-sm">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Client Logos */}
        <div className="mb-24 py-16 border-t border-b border-[rgba(255,255,255,0.06)]">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="text-[#8888AA] text-sm uppercase tracking-widest font-mono mb-8">
              Trusted by forward-thinking companies
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CLIENTS.map((client, i) => (
              <motion.div
                key={client.id}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="group bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-lg p-4 flex flex-col items-center justify-center gap-3 hover:border-[#7B5CFA]/50 hover:bg-[#7B5CFA]/5 transition-all duration-300 cursor-pointer aspect-square"
              >
                <div className="text-3xl">{client.logo}</div>
                <div className="text-center">
                  <p className="text-white font-semibold text-sm">
                    {client.name}
                  </p>
                  <p className="text-[#8888AA] text-xs">{client.industry}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-24">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h3 className="text-white font-bold text-2xl mb-4">
              Certifications & Recognition
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACHIEVEMENTS.map((ach, i) => (
              <motion.div
                key={ach.label}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-gradient-to-br from-[#7B5CFA]/10 to-transparent border border-[#7B5CFA]/30 rounded-xl p-6 flex items-center gap-4 hover:border-[#7B5CFA]/60 transition-all duration-300"
              >
                <div className="text-4xl">{ach.icon}</div>
                <div>
                  <p className="text-white font-semibold">{ach.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h3 className="text-[#7B5CFA] font-mono text-[11px] uppercase tracking-[0.12em] mb-4">
              Client Voices
            </h3>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-display">
              What our clients say.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((test, i) => (
              <motion.div
                key={test.id}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl p-8 hover:border-[#7B5CFA]/50 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-4">
                  {Array.from({ length: test.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 fill-[#F0C060] text-[#F0C060]"
                    />
                  ))}
                </div>

                <p className="text-[#8888AA] text-lg leading-relaxed mb-6 italic">
                  "{test.text}"
                </p>

                <div className="flex items-center gap-3 pt-6 border-t border-[rgba(255,255,255,0.06)]">
                  <div className="w-12 h-12 rounded-full bg-[#7B5CFA]/20 border border-[#7B5CFA]/50 flex items-center justify-center text-white font-semibold text-sm">
                    {test.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">
                      {test.author}
                    </p>
                    <p className="text-[#8888AA] text-xs">
                      {test.role} at {test.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
