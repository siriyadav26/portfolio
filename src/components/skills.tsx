"use client";

import { SectionWrapper } from "@/components/section-wrapper";
import { Code, Database, Wrench, Brain, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    skills: ["C", "Java", "Python", "JavaScript", "SQL"],
    borderColor: "border-[#F64A71]",
    iconBg: "bg-[#F64A71]",
    badgeBorder: "border-[#F64A71]",
    badgeBg: "bg-[#1a1a2e]",
    badgeText: "text-[#F64A71]",
    shadowClass: "shadow-pixel",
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
    borderColor: "border-[#E97451]",
    iconBg: "bg-[#E97451]",
    badgeBorder: "border-[#E97451]",
    badgeBg: "bg-[#1a1a2e]",
    badgeText: "text-[#E97451]",
    shadowClass: "shadow-pixel-orange",
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "MongoDB", "Mongoose"],
    borderColor: "border-[#CB2821]",
    iconBg: "bg-[#CB2821]",
    badgeBorder: "border-[#CB2821]",
    badgeBg: "bg-[#1a1a2e]",
    badgeText: "text-[#e0e0e0]",
    shadowClass: "shadow-pixel-sm",
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "GitHub", "Postman", "Linux", "VS Code"],
    borderColor: "border-[#E97451]",
    iconBg: "bg-[#E97451]",
    badgeBorder: "border-[#E97451]",
    badgeBg: "bg-[#1a1a2e]",
    badgeText: "text-[#E97451]",
    shadowClass: "shadow-pixel-orange-sm",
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
    borderColor: "border-[#F64A71]",
    iconBg: "bg-[#F64A71]",
    badgeBorder: "border-[#F64A71]",
    badgeBg: "bg-[#1a1a2e]",
    badgeText: "text-[#F64A71]",
    shadowClass: "shadow-pixel-sm",
  },
];

export function Skills() {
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className={`bg-[#1a1a2e] border-2 ${category.borderColor} p-6 ${category.shadowClass} hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-none`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`flex items-center justify-center size-10 ${category.iconBg} text-white border border-[#0f0f23]`}
                  >
                    <Icon className="size-5" />
                  </div>
                  <h3
                    className="font-bold text-[#e0e0e0]"
                    style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "9px" }}
                  >
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-2 py-1 text-[10px] font-bold ${category.badgeBg} border ${category.badgeBorder} ${category.badgeText} transition-none`}
                      style={{ fontFamily: "var(--font-press-start-2p)" }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
