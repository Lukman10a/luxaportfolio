"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-[20px] bg-background/80 border-b ${
          scrolled
            ? "border-primary-accent/30 pb-4 pt-4"
            : "border-transparent pb-6 pt-6"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <span className="font-sans font-bold text-2xl tracking-tighter">
              LUX
            </span>
            <span className="text-primary-accent">◆</span>
            <span className="font-sans font-bold text-2xl tracking-tighter">
              A
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-medium text-[14px] text-text-primary">
            {[
              { label: "Services", href: "/#services", isAnchor: true },
              { label: "Work", href: "/case-studies", isAnchor: false },
              { label: "About", href: "/about", isAnchor: false },
              { label: "Metrics", href: "/metrics", isAnchor: false },
              { label: "Contact", href: "/#contact", isAnchor: true },
            ].map((item) => (
              <div key={item.label} className="relative group cursor-pointer">
                {item.isAnchor ? (
                  <a
                    href={item.href}
                    className="hover:text-text-primary text-text-secondary transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className={`transition-colors ${
                      pathname === item.href
                        ? "text-text-primary"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="group relative inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary-accent text-white font-medium text-[14px] shadow-[0_0_20px_rgba(123,92,250,0.4)] hover:shadow-[0_0_30px_rgba(123,92,250,0.6)] hover:scale-105 transition-all duration-300"
            >
              Start a Project
            </a>
          </div>

          <button
            className="md:hidden text-text-primary"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-background p-6 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="flex items-center gap-1">
                <span className="font-sans font-bold text-xl tracking-tighter">
                  LUX
                </span>
                <span className="text-primary-accent text-xs">◆</span>
                <span className="font-sans font-bold text-xl tracking-tighter">
                  A
                </span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-8 text-2xl font-semibold">
              {[
                { label: "Services", href: "/#services", isAnchor: true },
                { label: "Work", href: "/case-studies", isAnchor: false },
                { label: "About", href: "/about", isAnchor: false },
                { label: "Metrics", href: "/metrics", isAnchor: false },
                { label: "Contact", href: "/#contact", isAnchor: true },
              ].map((item) => (
                <div key={item.label}>
                  {item.isAnchor ? (
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="hover:text-primary-accent transition-colors"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="hover:text-primary-accent transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
