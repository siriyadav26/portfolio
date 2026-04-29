"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/section-wrapper";
import { TiltCard } from "@/components/tilt-card";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Princeton Data Science",
    link: "https://drive.google.com/file/d/1mrILcIdQVlbVJUkEAB4QRtpuhE42DUgY/view",
  },
  {
    title: "Web Development Certificate - Apna College",
    link: "https://drive.google.com/file/d/1XDQY5V_VPP3d8-mJYQfZbMDQDuFJRX4y/view",
  },
  {
    title: "Cybersecurity Certificate - CISCO Networking Academy",
    link: "https://drive.google.com/file/d/1Gv2NF-YVPcZpXDbVNvHIAtSuOgrJFk_q/view",
  },
];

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

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

export function Certifications() {
  const listRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(listRef, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="certifications" className="py-20 bg-[#0f0f23]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#F64A71] mb-3"
            style={{ fontFamily: "var(--font-press-start-2p)" }}
          >
            CERTS
          </h2>
          <div className="w-16 h-1 bg-[#F64A71] mx-auto" />
        </div>

        <motion.div
          ref={listRef}
          className="max-w-2xl mx-auto space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {certifications.map((cert, index) => (
            <motion.div key={cert.title} variants={itemVariants}>
              <TiltCard maxTilt={5} scale={1.01} glareEnabled={true}>
                <div
                  className={`flex items-center gap-4 p-4 sm:p-5 bg-[#1a1a2e] border-2 ${
                    index % 2 === 0 ? "border-[#F64A71] shadow-pixel-sm" : "border-[#E97451] shadow-pixel-orange-sm"
                  } transition-none`}
                >
                  <div
                    className={`flex items-center justify-center size-10 border-2 ${
                      index % 2 === 0 ? "border-[#F64A71] text-[#F64A71]" : "border-[#E97451] text-[#E97451]"
                    } bg-[#0f0f23] shrink-0`}
                  >
                    <Award className="size-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-[#e0e0e0] text-sm sm:text-base">
                      {cert.title}
                    </h3>
                  </div>
                  <motion.a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${cert.title} certificate`}
                    className={`retro-btn flex items-center gap-1 px-3 py-2 bg-[#1a1a2e] border-2 border-[#2a2a4a] text-[#a0a0b0] text-[8px] font-bold hover:text-[#F64A71] hover:border-[#F64A71] hover:shadow-pixel-sm hover:translate-x-[1px] hover:translate-y-[1px] transition-none shrink-0`}
                    style={{ fontFamily: "var(--font-press-start-2p)" }}
                    whileHover={{
                      scale: 1.1,
                      boxShadow: "0 0 8px #F64A71, 0 0 16px rgba(246, 74, 113, 0.3)",
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ExternalLink className="size-3" />
                    VIEW
                  </motion.a>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
