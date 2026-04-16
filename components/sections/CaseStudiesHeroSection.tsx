"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export const CaseStudiesHeroSection = () => {
  const heroTextRef = useRef<HTMLHeadingElement>(null);
  const bgOrbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
      <div
        ref={bgOrbRef}
        className="absolute -top-[20%] -left-[10%] w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full blur-[120px] bg-[#7B5CFA] opacity-15 pointer-events-none"
      />

      <div className="max-w-[1400px] w-full mx-auto relative z-10 pt-12 md:pt-0">
        <h1
          ref={heroTextRef}
          className="text-5xl md:text-[80px] lg:text-[96px] leading-[1.05] tracking-[-0.04em] font-bold text-[#F0F0FF] mb-8 font-display"
        >
          <div className="overflow-hidden inline-block">
            <span className="word inline-block">Deep</span>
          </div>{" "}
          <div className="overflow-hidden inline-block">
            <span className="word inline-block">dives</span>
          </div>{" "}
          <div className="overflow-hidden inline-block">
            <span className="word inline-block">into</span>
          </div>{" "}
          <div className="overflow-hidden inline-block">
            <span className="word inline-block">impact</span>
          </div>
        </h1>

        <p className="text-lg md:text-xl text-[#8888AA] mb-12 max-w-2xl leading-relaxed">
          Detailed engineering case studies with metrics, challenges, solutions,
          and results.
        </p>
      </div>
    </section>
  );
};
