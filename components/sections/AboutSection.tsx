"use client";

import { motion } from "framer-motion";

export const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-24 bg-[#0F0F1A] border-y border-[rgba(255,255,255,0.04)] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-8 font-display">
            We believe in the power of great software.
          </h2>
          <div className="space-y-6 text-[#8888AA] text-[16px] leading-relaxed">
            <p>
              At LUXA, we operate at the intersection of stunning design and raw
              engineering power. We are not just a development shop—we are
              technical partners.
            </p>
            <p>
              We build zero-compromise systems replacing legacy tools, launching
              disruptive startups, and transforming enterprise friction into
              operational gold.
            </p>
            <p>
              Your codebase is an asset, not a liability. We construct it with
              precision so you own a scalable future.
            </p>
          </div>
        </motion.div>

        <div className="relative w-full h-[300px] flex items-center justify-center lg:-mr-12 overflow-hidden">
          <div className="rotate-2 md:rotate-3 flex flex-col gap-4 w-[150%] relative">
            <div className="animate-marquee gap-4 pb-2">
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`px-6 py-3 rounded-full font-mono text-sm tracking-widest uppercase font-bold ${idx % 2 === 0 ? "bg-[#7B5CFA] text-white" : "bg-transparent border border-[#7B5CFA] text-[#7B5CFA]"}`}
                >
                  {
                    [
                      "Ship Fast",
                      "Zero Fluff",
                      "Code Quality",
                      "Direct Access",
                      "Fair Pricing",
                    ][idx % 5]
                  }
                </span>
              ))}
            </div>
            <div
              className="animate-marquee gap-4 pb-2"
              style={{ animationDirection: "reverse" }}
            >
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`px-6 py-3 rounded-full font-mono text-sm tracking-widest uppercase font-bold ${idx % 2 !== 0 ? "bg-white text-[#080810]" : "bg-[#161625] text-white"}`}
                >
                  {
                    [
                      "Ship Fast",
                      "Zero Fluff",
                      "Code Quality",
                      "Direct Access",
                      "Fair Pricing",
                    ][idx % 5]
                  }
                </span>
              ))}
            </div>
          </div>
          <div className="absolute inset-y-0 left-0 w-12 md:w-32 bg-gradient-to-r from-[#0F0F1A] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-12 md:w-32 bg-gradient-to-l from-[#0F0F1A] to-transparent z-10 pointer-events-none" />
        </div>
      </div>
    </section>
  );
};
