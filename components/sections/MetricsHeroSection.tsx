"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { RecentDeploymentsTicker } from "../RecentDeploymentsTicker";

export const MetricsHeroSection = () => {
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

      <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 pt-12 md:pt-0">
        <div className="flex flex-col justify-center items-start">
          <h1
            ref={heroTextRef}
            className="text-5xl md:text-[80px] lg:text-[96px] leading-[1.05] tracking-[-0.04em] font-bold text-[#F0F0FF] mb-8 font-display"
          >
            <div className="overflow-hidden inline-block">
              <span className="word inline-block">Metrics</span>
            </div>{" "}
            <div className="overflow-hidden inline-block">
              <span className="word inline-block">that</span>
            </div>{" "}
            <div className="overflow-hidden inline-block">
              <span className="word inline-block">matter</span>
            </div>
          </h1>

          <p className="text-lg md:text-xl text-[#8888AA] mb-12 max-w-xl leading-relaxed">
            Real performance data. Real client impact. Real results.
          </p>

          <a
            href="#social-proof"
            className="group relative inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#7B5CFA] text-white font-medium shadow-[0_0_20px_rgba(123,92,250,0.4)] hover:shadow-[0_0_30px_rgba(123,92,250,0.6)] hover:scale-105 transition-all duration-300"
          >
            View Full Report
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center"
        >
          <RecentDeploymentsTicker />
        </motion.div>
      </div>
    </section>
  );
};
