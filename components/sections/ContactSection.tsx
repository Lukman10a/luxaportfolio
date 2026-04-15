"use client";

import { motion } from "framer-motion";

export const ContactSection = () => {
  return (
    <section
      id="contact"
      className="py-32 px-6 md:px-12 bg-[#080810] relative overflow-hidden"
    >
      {/* Glow behind */}
      <div className="absolute inset-0 m-auto w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-gradient-to-tr from-[#7B5CFA] to-[#00D4FF] opacity-5 filter blur-[100px] pointer-events-none" />

      <div className="max-w-[800px] mx-auto relative z-10 text-center">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-[#7B5CFA] font-mono text-[11px] uppercase tracking-[0.12em] mb-4">
            Start a conversation
          </h3>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 font-display">
            Let&apos;s build something extraordinary.
          </h2>
          <p className="text-[#8888AA] text-[15px] md:text-lg max-w-2xl mx-auto mb-16">
            We take on a limited number of projects per quarter. If you have
            something worth building — let&apos;s talk.
          </p>

          <form
            className="text-left bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] p-6 md:p-12 rounded-2xl shadow-2xl"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-[#8888AA] font-mono text-[11px] uppercase tracking-wider mb-2">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Jane Doe"
                  className="w-full bg-[#161625] border border-[rgba(255,255,255,0.05)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7B5CFA] transition-colors"
                />
              </div>
              <div>
                <label className="block text-[#8888AA] font-mono text-[11px] uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="jane@company.com"
                  className="w-full bg-[#161625] border border-[rgba(255,255,255,0.05)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7B5CFA] transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-[#8888AA] font-mono text-[11px] uppercase tracking-wider mb-2">
                  Project Type
                </label>
                <select className="w-full bg-[#161625] border border-[rgba(255,255,255,0.05)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7B5CFA] transition-colors appearance-none">
                  <option>Web App Development</option>
                  <option>Mobile App</option>
                  <option>UI/UX Design</option>
                  <option>Full Stack Overhaul</option>
                </select>
              </div>
              <div>
                <label className="block text-[#8888AA] font-mono text-[11px] uppercase tracking-wider mb-2">
                  Budget Range
                </label>
                <select className="w-full bg-[#161625] border border-[rgba(255,255,255,0.05)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7B5CFA] transition-colors appearance-none">
                  <option>$10k - $25k</option>
                  <option>$25k - $50k</option>
                  <option>$50k - $100k</option>
                  <option>$100k+</option>
                </select>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-[#8888AA] font-mono text-[11px] uppercase tracking-wider mb-2">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about the problem you're trying to solve..."
                className="w-full bg-[#161625] border border-[rgba(255,255,255,0.05)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7B5CFA] transition-colors resize-none"
              />
            </div>

            <button className="w-full py-4 rounded-xl bg-[#7B5CFA] text-white font-medium text-[15px] shadow-[0_0_20px_rgba(123,92,250,0.4)] hover:shadow-[0_0_30px_rgba(123,92,250,0.6)] hover:-translate-y-1 transition-all duration-300">
              Send Message →
            </button>
          </form>

          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6 text-[#8888AA] text-sm md:text-base">
            <span>Prefer direct email?</span>
            <a
              href="mailto:hello@luxa.agency"
              className="text-[#7B5CFA] font-medium hover:underline hover:text-white transition-colors"
            >
              hello@luxa.agency
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
