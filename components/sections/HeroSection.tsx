"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Check } from "lucide-react";

export const HeroSection = () => {
  const heroTextRef = useRef<HTMLHeadingElement>(null);
  const bgOrbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero Text GSAP Animation
    if (heroTextRef.current) {
      const words = heroTextRef.current.querySelectorAll(".word");
      gsap.fromTo(
        words,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.07,
          ease: "power3.out",
          delay: 0.2,
        },
      );
    }

    // BG Orb GSAP Animation
    if (bgOrbRef.current) {
      gsap.to(bgOrbRef.current, {
        x: "30vw",
        y: "20vh",
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden px-6 md:px-12">
      {/* Background gradient orb */}
      <div
        ref={bgOrbRef}
        className="absolute -top-[20%] -left-[10%] w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full blur-[120px] bg-[#7B5CFA] opacity-15 pointer-events-none"
      />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSJub25lIi8+CjxjaXJjbGUgY3g9IjEiIGN5PSIxIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz4KPC9zdmc+')] opacity-50 pointer-events-none" />

      <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 pt-12 md:pt-0">
        <div className="lg:col-span-7 flex flex-col justify-center items-start">
          <a
            href="#contact"
            className="inline-flex flex-shrink-0 items-center gap-2 px-3 py-1.5 rounded-full border border-[#7B5CFA]/40 bg-[#161625]/80 backdrop-blur-sm mb-12 hover:border-[#7B5CFA] transition-colors hoverable group"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs font-mono tracking-wide text-[#F0F0FF] whitespace-nowrap">
              Currently accepting new projects
            </span>
          </a>

          <h2 className="text-[#7B5CFA] font-mono text-[11px] uppercase tracking-[0.12em] mb-4">
            Software Agency
          </h2>

          <h1
            ref={heroTextRef}
            className="text-5xl md:text-[80px] lg:text-[96px] leading-[1.05] tracking-[-0.04em] font-bold text-[#F0F0FF] mb-8 font-display"
          >
            <div className="overflow-hidden inline-block">
              <span className="word inline-block">We</span>
            </div>{" "}
            <div className="overflow-hidden inline-block">
              <span className="word inline-block">build</span>
            </div>{" "}
            <div className="overflow-hidden inline-block">
              <span className="word inline-block">software</span>
            </div>
            <br />
            <div className="overflow-hidden inline-block">
              <span className="word inline-block">that</span>
            </div>{" "}
            <div className="overflow-hidden inline-block">
              <span className="word inline-block text-[#7B5CFA] italic pr-4">
                moves.
              </span>
            </div>
          </h1>

          <p
            className="text-[#8888AA] text-[17px] md:text-xl leading-[1.75] max-w-[540px] mb-12 animate-fade-in opacity-0"
            style={{ animation: "fadeIn 1s ease-out 0.8s forwards" }}
          >
            Precision engineering for founders, startups, and enterprises who
            refuse to settle.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto animate-fade-in opacity-0"
            style={{ animation: "fadeIn 1s ease-out 1s forwards" }}
          >
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#7B5CFA] text-white font-medium text-[15px] shadow-[0_0_20px_rgba(123,92,250,0.4)] hover:shadow-[0_0_40px_rgba(123,92,250,0.6)] hover:-translate-y-1 transition-all duration-300 text-center"
            >
              Start a Project →
            </a>
            <a
              href="#work"
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-[rgba(255,255,255,0.2)] bg-transparent text-white font-medium text-[15px] hover:bg-white/5 hover:-translate-y-1 transition-all duration-300 text-center"
            >
              View Our Work
            </a>
          </div>

          {/* Quick stats pills */}
          <div
            className="mt-16 flex flex-wrap gap-4 animate-fade-in opacity-0"
            style={{ animation: "fadeIn 1s ease-out 1.2s forwards" }}
          >
            {["24h Response", "0 Hidden Fees", "100% Ownership"].map(
              (stat, i) => (
                <div
                  key={i}
                  className="px-4 py-2 rounded-lg bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] border-l-2 border-l-[#7B5CFA] text-[13px] text-[#8888AA] font-mono flex items-center gap-2"
                >
                  <Check className="w-3 h-3 text-[#7B5CFA]" /> {stat}
                </div>
              ),
            )}
          </div>
        </div>

        <div className="lg:col-span-5 hidden lg:flex items-center justify-center relative pointer-events-none">
          <div
            className="relative w-full aspect-square max-w-[500px] animate-fade-in opacity-0"
            style={{ animation: "fadeIn 2s ease-out 0.5s forwards" }}
          >
            {/* Abstract CSS shapes to simulate 3D/hologram */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-x-0 mx-auto w-3/4 h-3/4 border border-[#7B5CFA]/30 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360, scale: [1, 1.1, 1] }}
              transition={{
                rotate: { duration: 40, repeat: Infinity, ease: "linear" },
                scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute inset-y-0 my-auto right-0 w-[40%] h-[40%] border border-[#00D4FF]/30 rounded-full"
            />
            <motion.div
              animate={{ rotateY: 360, rotateX: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 m-auto w-[60%] h-[60%] border border-[rgba(255,255,255,0.1)] rounded-[30%] bg-gradient-to-br from-[#7B5CFA]/10 to-transparent backdrop-blur-sm shadow-[0_0_50px_rgba(123,92,250,0.1)] flex items-center justify-center"
            >
              <div className="w-12 h-12 bg-gradient-to-tr from-[#7B5CFA] to-[#00D4FF] rounded-sm shadow-[0_0_20px_rgba(123,92,250,0.5)] rotate-45" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
