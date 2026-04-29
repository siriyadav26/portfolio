"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/section-wrapper";
import { TiltCard } from "@/components/tilt-card";
import { Code, Server, Lightbulb } from "lucide-react";

// Staggered animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

export function About() {
  const cardsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardsRef, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="about" className="py-20 bg-[#0f0f23]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title — pixel font */}
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#F64A71] mb-3"
            style={{ fontFamily: "var(--font-press-start-2p)" }}
          >
            ABOUT ME
          </h2>
          <div className="w-16 h-1 bg-[#F64A71] mx-auto" />
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Main about card with marching ants border */}
          <div className="bg-[#1a1a2e] border-2 border-[#F64A71] p-6 sm:p-8 shadow-pixel pixel-corner relative">
            {/* Animated pixel border overlay */}
            <div className="absolute inset-0 pixel-border-animate opacity-20 pointer-events-none" aria-hidden="true" />
            <p className="text-[#e0e0e0] leading-relaxed text-base sm:text-lg mb-6 relative z-10">
              Computer Science undergraduate with strong foundations in data
              structures, algorithms, and backend development. Experienced in
              building full-stack applications using the MERN stack and deploying
              scalable web applications. Strong interest in backend systems,
              scalable architecture, and problem solving.
            </p>
            <p className="text-[#a0a0b0] leading-relaxed relative z-10">
              My journey in software engineering has been driven by a deep
              curiosity for how systems work under the hood. From designing RESTful
              APIs to optimizing database queries, I thrive on the challenges that
              come with building reliable, scalable backend systems. Through
              hands-on projects like NoteMaking and various hackathon initiatives,
              I&apos;ve learned to translate complex requirements into clean,
              maintainable code. I believe that great software is built at the
              intersection of solid engineering principles and genuine empathy for
              the end user — and I bring that philosophy to every line of code I
              write.
            </p>
          </div>

          {/* Highlight cards with staggered entrance */}
          <motion.div
            ref={cardsRef}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {[
              {
                icon: Code,
                title: "Full-Stack Dev",
                desc: "Building end-to-end web applications with the MERN stack",
                borderColor: "border-[#F64A71]",
                iconBg: "bg-[#1a1a2e]",
                iconText: "text-[#F64A71]",
                shadowClass: "shadow-pixel-sm",
              },
              {
                icon: Server,
                title: "Backend Eng",
                desc: "Designing scalable APIs, rate limiting, and system architecture",
                borderColor: "border-[#E97451]",
                iconBg: "bg-[#1a1a2e]",
                iconText: "text-[#E97451]",
                shadowClass: "shadow-pixel-orange-sm",
              },
              {
                icon: Lightbulb,
                title: "Problem Solving",
                desc: "Strong foundation in DSA with active competitive programming",
                borderColor: "border-[#CB2821]",
                iconBg: "bg-[#1a1a2e]",
                iconText: "text-[#CB2821]",
                shadowClass: "shadow-pixel-sm",
              },
            ].map((item) => (
              <motion.div key={item.title} variants={cardVariants}>
                <TiltCard maxTilt={6} scale={1.02} glareEnabled={true}>
                  <div
                    className={`flex items-start gap-3 p-4 bg-[#1a1a2e] border-2 ${item.borderColor} ${item.shadowClass} h-full`}
                  >
                    <motion.div
                      className={`flex items-center justify-center size-10 ${item.iconBg} border border-[#2a2a4a] ${item.iconText} shrink-0`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    >
                      <item.icon className="size-5" />
                    </motion.div>
                    <div>
                      <h3 className="font-bold text-[#e0e0e0] text-sm" style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "9px" }}>
                        {item.title}
                      </h3>
                      <p className="text-[#a0a0b0] text-xs mt-2">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
