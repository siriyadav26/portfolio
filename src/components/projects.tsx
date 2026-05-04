"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/section-wrapper";
import { TiltCard } from "@/components/tilt-card";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Web Security Analyzer",
    subtitle: "Next.js",
    description:
      "Full-stack AI-powered Web Security Analyzer featuring real-time vulnerability scanning, threat detection, and an interactive chat interface powered by a large language model. Built with Next.js, TypeScript, and PostgreSQL (Supabase), deployed on Vercel with secure user authentication and Prisma ORM.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Prisma", "Vercel", "LLM"],
    liveUrl: "https://web-security-analyzer.vercel.app/",
    borderColor: "border-[#7C3AED]",
    accentColor: "bg-[#7C3AED]",
  },
  {
    title: "NoteMaking",
    subtitle: "MERN Stack",
    description:
      "Full-stack note-taking application built with MongoDB, Express.js, React.js, and Node.js. Features RESTful APIs for CRUD operations, Redis-based rate limiting via Upstash to prevent API abuse, and production deployment on Render with environment configuration.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Redis/Upstash", "Render"],
    liveUrl: "https://notemaking-5.onrender.com",
    borderColor: "border-[#F64A71]",
    accentColor: "bg-[#F64A71]",
  },
  {
    title: "Blog Platform",
    subtitle: "Next.js",
    description:
      "Responsive blog platform built with Next.js featuring reusable components, dynamic routing, content rendering, and performance optimization.",
    tech: ["Next.js", "React.js", "Vercel"],
    liveUrl: "https://blog-zeta-taupe-68.vercel.app/",
    borderColor: "border-[#E97451]",
    accentColor: "bg-[#E97451]",
  },
  {
    title: "Healthcare Hackathon",
    subtitle: "AI & Healthcare Tech",
    description:
      "Designed an elderly healthcare website integrated with an AI assistant, and built a healthcare application prototype to assist patients with basic services.",
    tech: ["AI Integration", "Healthcare Tech", "Web Dev"],
    liveUrl: null,
    borderColor: "border-[#CB2821]",
    accentColor: "bg-[#CB2821]",
  },
];

// Staggered animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export function Projects() {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="projects" className="py-20 bg-[#0f0f23]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#F64A71] mb-3"
            style={{ fontFamily: "var(--font-press-start-2p)" }}
          >
            PROJECTS
          </h2>
          <div className="w-16 h-1 bg-[#F64A71] mx-auto" />
        </div>

        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={cardVariants}>
              <TiltCard maxTilt={8} scale={1.02} glareEnabled={true}>
                <div
                  className={`group bg-[#1a1a2e] border-2 ${project.borderColor} shadow-pixel overflow-hidden h-full`}
                >
                  {/* Top accent bar — solid color */}
                  <div className={`h-1 ${project.accentColor}`} />

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <h3
                          className="text-[#e0e0e0] font-bold text-lg"
                          style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "11px" }}
                        >
                          {project.title}
                        </h3>
                        <p className="text-[#E97451] font-bold text-sm mt-1">
                          {project.subtitle}
                        </p>
                      </div>
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.title}`}
                          className="retro-btn flex items-center gap-1 px-3 py-2 bg-[#F64A71] border-2 border-[#CB2821] text-white text-[8px] font-bold shadow-pixel-sm hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] transition-none shrink-0"
                          style={{ fontFamily: "var(--font-press-start-2p)" }}
                          whileHover={{
                            scale: 1.1,
                            boxShadow: "0 0 8px #F64A71, 0 0 16px rgba(246, 74, 113, 0.4)",
                          }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <ExternalLink className="size-3" />
                          LIVE
                        </motion.a>
                      )}
                    </div>

                    <p className="text-[#a0a0b0] text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Tech stack — pixel tags with stagger */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <motion.span
                          key={t}
                          className="px-2 py-1 text-[8px] font-bold bg-[#0f0f23] border border-[#2a2a4a] text-[#a0a0b0] transition-none"
                          style={{ fontFamily: "var(--font-press-start-2p)" }}
                          whileHover={{
                            borderColor: "#F64A71",
                            color: "#F64A71",
                          }}
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
