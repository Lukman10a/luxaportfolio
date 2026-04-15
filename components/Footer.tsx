import React from "react";
import { Github, Linkedin, Twitter } from "./Icons";

export const Footer = () => {
  return (
    <footer className="bg-background border-t border-[rgba(123,92,250,0.2)] md:px-12 px-6 py-12">
      <div className="max-w-350 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-1 mb-2">
              <span className="font-sans font-bold text-2xl tracking-tighter text-white">
                LUX
              </span>
              <span className="text-primary-accent">◆</span>
              <span className="font-sans font-bold text-2xl tracking-tighter text-white">
                A
              </span>
            </div>
            <p className="text-text-secondary text-sm">
              We build software that moves.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-4 md:gap-6 font-medium text-[13px] text-text-secondary">
            {["Services", "Work", "About"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex gap-4 text-text-secondary">
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center hover:bg-surface-raised hover:text-white transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center hover:bg-surface-raised hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center hover:bg-surface-raised hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="border-t border-[rgba(255,255,255,0.04)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] font-mono text-text-muted">
          <p>© 2026 LUXA. Built with precision.</p>
          <p>System Online</p>
        </div>
      </div>
    </footer>
  );
};
