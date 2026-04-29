"use client";

import { SectionWrapper } from "@/components/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Wrench, Brain, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    color: "teal",
    skills: ["C", "Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Web & Frameworks",
    icon: Globe,
    color: "emerald",
    skills: [
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    color: "teal",
    skills: ["MySQL", "MongoDB", "Mongoose"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    color: "emerald",
    skills: ["Git", "GitHub", "Postman", "Linux", "VS Code"],
  },
  {
    title: "Concepts",
    icon: Brain,
    color: "teal",
    skills: [
      "Data Structures",
      "Algorithms",
      "OOPS",
      "Operating Systems",
      "DBMS",
    ],
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; iconBg: string; iconText: string }> = {
  teal: {
    bg: "bg-teal-50",
    text: "text-teal-700",
    border: "border-teal-200",
    iconBg: "bg-teal-100",
    iconText: "text-teal-600",
  },
  emerald: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    iconBg: "bg-emerald-100",
    iconText: "text-emerald-600",
  },
};

export function Skills() {
  return (
    <SectionWrapper id="skills" className="py-20 bg-gray-50/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Skills
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const colors = colorMap[category.color];
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className={`rounded-2xl p-6 bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`flex items-center justify-center size-10 rounded-lg ${colors.iconBg} ${colors.iconText}`}
                  >
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-semibold text-gray-900">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className={`${colors.text} ${colors.border} hover:${colors.bg} transition-colors font-normal`}
                    >
                      {skill}
                    </Badge>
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
