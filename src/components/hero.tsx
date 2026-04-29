"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Phone, Linkedin, Github, ChevronDown, Download } from "lucide-react";
import { FloatingPixels } from "@/components/floating-pixels";

// Typing animation hook
function useTypingEffect(text: string, speed: number = 80, startDelay: number = 800) {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setHasStarted(true);
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.substring(0, i + 1));
          i++;
        } else {
          setIsComplete(true);
          clearInterval(interval);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(startTimer);
  }, [text, speed, startDelay]);

  return { displayText, isComplete, hasStarted };
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Parallax transforms
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 50]);

  // Typing effect for tagline
  const { displayText, isComplete, hasStarted } = useTypingEffect(
    "CS ENGINEER | FULL-STACK DEV | PROBLEM SOLVER",
    80,
    800
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-[#0f0f23] pixel-grid-bg overflow-hidden"
    >
      {/* Floating pixel decorations */}
      <FloatingPixels />

      {/* Pixel art decoration — top-left corner */}
      <motion.div
        className="absolute top-20 left-8 hidden lg:block"
        style={{ y: bgY }}
        aria-hidden="true"
      >
        <div className="grid grid-cols-5 grid-rows-5 gap-[2px]">
          {[
            0,1,1,0,0,
            1,1,1,1,0,
            1,1,1,1,1,
            0,1,1,1,0,
            0,0,1,0,0,
          ].map((cell, i) => (
            <div
              key={i}
              className={`size-3 ${cell ? "bg-[#F64A71]" : "bg-transparent"}`}
            />
          ))}
        </div>
      </motion.div>

      {/* Pixel art decoration — bottom-right corner */}
      <motion.div
        className="absolute bottom-20 right-8 hidden lg:block"
        style={{ y: bgY }}
        aria-hidden="true"
      >
        <div className="grid grid-cols-5 grid-rows-5 gap-[2px]">
          {[
            0,0,1,0,0,
            0,1,1,1,0,
            1,1,1,1,1,
            0,1,1,1,0,
            0,0,1,0,0,
          ].map((cell, i) => (
            <div
              key={i}
              className={`size-3 ${cell ? "bg-[#E97451]" : "bg-transparent"}`}
            />
          ))}
        </div>
      </motion.div>

      {/* Animated marching-ants border container */}
      <div className="absolute inset-4 sm:inset-8 lg:inset-16 pointer-events-none pixel-border-animate opacity-30" aria-hidden="true" />

      <motion.div
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        style={{ y: contentY }}
      >
        {/* Open to Opportunities badge — pixel style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1a1a2e] border-2 border-[#F64A71] text-[#F64A71] text-xs font-bold mb-8 shadow-pixel-sm">
            <span className="size-2 bg-[#F64A71] animate-pixel-blink" />
            <span style={{ fontFamily: "var(--font-press-start-2p)" }} className="text-[8px] tracking-wider">
              OPEN TO OPPORTUNITIES
            </span>
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#e0e0e0] tracking-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
        >
          Hi, I&apos;m{" "}
          <span className="text-[#F64A71] neon-glow" style={{ fontFamily: "var(--font-press-start-2p)" }}>
            Siri V
          </span>
        </motion.h1>

        {/* Subtitle — Typewriter effect */}
        <motion.p
          className="text-sm sm:text-base text-[#E97451] mb-2 font-bold tracking-wider h-6"
          style={{ fontFamily: "var(--font-press-start-2p)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
        >
          {hasStarted && (
            <>
              {displayText}
              {!isComplete && <span className="typing-cursor" />}
              {isComplete && (
                <motion.span
                  className="typing-cursor"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.7, repeat: 3, repeatType: "reverse" }}
                />
              )}
            </>
          )}
        </motion.p>

        {/* Description */}
        <motion.p
          className="text-base sm:text-lg text-[#a0a0b0] max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.3 }}
        >
          A CS undergrad at JSSATE Bangalore with a 9.4 CGPA, passionate about
          backend systems, scalable architecture, and building full-stack
          applications with the MERN stack.
        </motion.p>

        {/* CTA Buttons — retro game style with hover glow */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.4 }}
        >
          <motion.a
            href="#projects"
            className="retro-btn inline-flex items-center gap-2 px-6 py-3 bg-[#F64A71] border-2 border-[#CB2821] text-white font-bold text-sm shadow-pixel hover:shadow-pixel-sm hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-none"
            style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "10px" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            VIEW PROJECTS
          </motion.a>
          <motion.a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn inline-flex items-center gap-2 px-6 py-3 bg-[#1a1a2e] border-2 border-[#E97451] text-[#E97451] font-bold text-sm shadow-pixel-orange hover:shadow-pixel-orange-sm hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-none"
            style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "10px" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="size-3" />
            DOWNLOAD CV
          </motion.a>
        </motion.div>

        {/* Contact Icons — pixel squares with hover glow */}
        <motion.div
          className="flex items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.5 }}
        >
          {[
            { icon: Mail, href: "mailto:yadavsiri74@gmail.com", label: "Email" },
            { icon: Phone, href: "tel:+919148056192", label: "Phone" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/siri-v-416457313", label: "LinkedIn" },
            { icon: Github, href: "https://github.com/siriyadav26", label: "GitHub" },
          ].map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center justify-center size-11 bg-[#1a1a2e] border-2 border-[#2a2a4a] text-[#a0a0b0] hover:text-[#F64A71] hover:border-[#F64A71] hover:bg-[#0f0f23] transition-none"
              aria-label={item.label}
              whileHover={{
                scale: 1.15,
                boxShadow: "0 0 8px #F64A71, 0 0 16px rgba(246, 74, 113, 0.4)",
              }}
              whileTap={{ scale: 0.9 }}
            >
              <item.icon className="size-4" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator — blinking pixel arrow */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 300, damping: 20 }}
      >
        <a
          href="#about"
          className="flex flex-col items-center text-[#F64A71] transition-none"
          aria-label="Scroll down"
        >
          <span className="text-[8px] mb-1 animate-pixel-blink" style={{ fontFamily: "var(--font-press-start-2p)" }}>
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="size-4" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
