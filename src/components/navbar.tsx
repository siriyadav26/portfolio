"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certs" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) => link.href.substring(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-none ${
        scrolled
          ? "bg-[#0f0f23] border-b-2 border-[#F64A71]"
          : "bg-[#0f0f23]/80 border-b border-[#2a2a4a]"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo — pixel font */}
        <a
          href="#"
          className="font-[var(--font-press-start-2p)] text-[#F64A71] text-xs sm:text-sm tracking-wider hover:text-[#E97451] transition-none"
          style={{ fontFamily: "var(--font-press-start-2p)" }}
        >
          SIRI_V
        </a>

        {/* Desktop Nav — retro HUD style */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-3 py-2 text-[10px] font-bold tracking-wider transition-none ${
                activeSection === link.href.substring(1)
                  ? "bg-[#F64A71] text-white border-2 border-[#CB2821] shadow-pixel-sm"
                  : "text-[#a0a0b0] border-2 border-transparent hover:text-[#F64A71] hover:border-[#2a2a4a] hover:bg-[#1a1a2e]"
              }`}
              style={{ fontFamily: "var(--font-press-start-2p)" }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            className="flex items-center justify-center size-10 border-2 border-[#2a2a4a] bg-[#1a1a2e] text-[#F64A71] hover:bg-[#F64A71] hover:text-white transition-none"
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu — game pause menu style */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Dark overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1 }}
              className="fixed inset-0 bg-black/70 z-40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* Pause menu panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-[#0f0f23] border-l-4 border-[#F64A71] z-50 md:hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b-2 border-[#2a2a4a]">
                <span
                  className="text-[#F64A71] text-[10px] font-bold tracking-wider"
                  style={{ fontFamily: "var(--font-press-start-2p)" }}
                >
                  PAUSED
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center size-8 border-2 border-[#CB2821] bg-[#1a1a2e] text-[#e0e0e0] hover:bg-[#CB2821] hover:text-white transition-none"
                  aria-label="Close menu"
                >
                  <X className="size-4" />
                </button>
              </div>

              {/* Nav links */}
              <div className="flex flex-col gap-2 p-4">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, type: "spring", stiffness: 300, damping: 20 }}
                    className={`px-4 py-3 text-[10px] font-bold tracking-wider border-2 transition-none ${
                      activeSection === link.href.substring(1)
                        ? "bg-[#F64A71] text-white border-[#CB2821] shadow-pixel-sm"
                        : "text-[#a0a0b0] border-[#2a2a4a] hover:text-[#F64A71] hover:border-[#F64A71] hover:bg-[#1a1a2e]"
                    }`}
                    style={{ fontFamily: "var(--font-press-start-2p)" }}
                  >
                    {`> ${link.label}`}
                  </motion.a>
                ))}
              </div>

              {/* Bottom decoration */}
              <div className="mt-auto p-4 border-t-2 border-[#2a2a4a]">
                <p className="text-[8px] text-[#a0a0b0] text-center" style={{ fontFamily: "var(--font-press-start-2p)" }}>
                  PRESS START
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
