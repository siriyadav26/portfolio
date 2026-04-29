"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/section-wrapper";
import { TiltCard } from "@/components/tilt-card";
import { Code, Database, Wrench, Brain, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    skills: ["C", "Java", "Python", "JavaScript", "SQL"],
    level: 85,
    showBar: false,
    borderColor: "border-[#F64A71]",
    iconBg: "bg-[#F64A71]",
    badgeBorder: "border-[#F64A71]",
    badgeBg: "bg-[#1a1a2e]",
    badgeText: "text-[#F64A71]",
    shadowClass: "shadow-pixel",
    barColor: "#F64A71",
  },
  {
    title: "Web & Frameworks",
    icon: Globe,
    skills: [
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
    ],
    level: 80,
    showBar: false,
    borderColor: "border-[#E97451]",
    iconBg: "bg-[#E97451]",
    badgeBorder: "border-[#E97451]",
    badgeBg: "bg-[#1a1a2e]",
    badgeText: "text-[#E97451]",
    shadowClass: "shadow-pixel-orange",
    barColor: "#E97451",
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "MongoDB", "Mongoose"],
    level: 75,
    showBar: false,
    borderColor: "border-[#CB2821]",
    iconBg: "bg-[#CB2821]",
    badgeBorder: "border-[#CB2821]",
    badgeBg: "bg-[#1a1a2e]",
    badgeText: "text-[#e0e0e0]",
    shadowClass: "shadow-pixel-sm",
    barColor: "#CB2821",
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "GitHub", "Postman", "Linux", "VS Code"],
    level: 78,
    showBar: false,
    borderColor: "border-[#E97451]",
    iconBg: "bg-[#E97451]",
    badgeBorder: "border-[#E97451]",
    badgeBg: "bg-[#1a1a2e]",
    badgeText: "text-[#E97451]",
    shadowClass: "shadow-pixel-orange-sm",
    barColor: "#E97451",
  },
  {
    title: "Concepts",
    icon: Brain,
    skills: [
      "Data Structures",
      "Algorithms",
      "OOPS",
      "Operating Systems",
      "DBMS",
    ],
    level: 90,
    showBar: false,
    borderColor: "border-[#F64A71]",
    iconBg: "bg-[#F64A71]",
    badgeBorder: "border-[#F64A71]",
    badgeBg: "bg-[#1a1a2e]",
    badgeText: "text-[#F64A71]",
    shadowClass: "shadow-pixel-sm",
    barColor: "#F64A71",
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

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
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

const badgeContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 15,
    },
  },
};

function PixelSkillBar({ level, color, isInView }: { level: number; color: string; isInView: boolean }) {
  const totalBlocks = 10;
  const filledBlocks = Math.round(level / 10);

  return (
    <div className="flex gap-[2px] mt-4" aria-label={`Skill level: ${level}%`}>
      {Array.from({ length: totalBlocks }).map((_, i) => (
        <motion.div
          key={i}
          className="h-2 flex-1"
          style={{
            backgroundColor: i < filledBlocks && isInView ? color : "#2a2a4a",
          }}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{
            delay: i * 0.08,
            duration: 0.3,
            type: "spring",
            stiffness: 300,
            damping: 15,
          }}
          // Origin from left for fill effect
        />
      ))}
    </div>
  );
}

export function Skills() {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="skills" className="py-20 bg-[#0f0f23] bg-dot-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#F64A71] mb-3"
            style={{ fontFamily: "var(--font-press-start-2p)" }}
          >
            SKILLS
          </h2>
          <div className="w-16 h-1 bg-[#F64A71] mx-auto" />
        </div>

        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div key={category.title} variants={cardVariants}>
                <TiltCard maxTilt={6} scale={1.02} glareEnabled={true}>
                  <div
                    className={`bg-[#1a1a2e] border-2 ${category.borderColor} p-6 ${category.shadowClass} h-full`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <motion.div
                        className={`flex items-center justify-center size-10 ${category.iconBg} text-white border border-[#0f0f23]`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      >
                        <Icon className="size-5" />
                      </motion.div>
                      <h3
                        className="font-bold text-[#e0e0e0]"
                        style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "9px" }}
                      >
                        {category.title}
                      </h3>
                    </div>
                    <motion.div
                      className="flex flex-wrap gap-2"
                      variants={badgeContainerVariants}
                      initial="hidden"
                      animate={isInView ? "visible" : "hidden"}
                    >
                      {category.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          className={`px-2 py-1 text-[10px] font-bold ${category.badgeBg} border ${category.badgeBorder} ${category.badgeText} transition-none cursor-default`}
                          style={{ fontFamily: "var(--font-press-start-2p)" }}
                          variants={badgeVariants}
                          whileHover={{
                            scale: 1.1,
                            y: -2,
                          }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </motion.div>
                    {/* Pixel skill bar — only shown for Tools & Concepts */}
                    {category.showBar && (
                      <PixelSkillBar
                        level={category.level}
                        color={category.barColor}
                        isInView={isInView}
                      />
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
