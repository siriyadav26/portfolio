"use client";

import { SectionWrapper } from "@/components/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "NoteMaking",
    subtitle: "MERN Stack",
    description:
      "Full-stack note-taking application built with MongoDB, Express.js, React.js, and Node.js. Features RESTful APIs for CRUD operations, Redis-based rate limiting via Upstash to prevent API abuse, and production deployment on Render with environment configuration.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Redis/Upstash", "Render"],
    liveUrl: "https://notemaking-5.onrender.com",
    accent: "teal",
  },
  {
    title: "Blog Platform",
    subtitle: "Next.js",
    description:
      "Responsive blog platform built with Next.js featuring reusable components, dynamic routing, content rendering, and performance optimization.",
    tech: ["Next.js", "React.js", "Vercel"],
    liveUrl: "https://blog-zeta-taupe-68.vercel.app/",
    accent: "emerald",
  },
  {
    title: "Healthcare Hackathon Projects",
    subtitle: "AI & Healthcare Tech",
    description:
      "Designed an elderly healthcare website integrated with an AI assistant, and built a healthcare application prototype to assist patients with basic services.",
    tech: ["AI Integration", "Healthcare Tech", "Web Development"],
    liveUrl: null,
    accent: "teal",
  },
];

export function Projects() {
  return (
    <SectionWrapper id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Projects
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="group hover:shadow-lg transition-all duration-300 border-gray-100 bg-white overflow-hidden"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl text-gray-900 group-hover:text-teal-700 transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-teal-600 font-medium text-sm mt-1">
                      {project.subtitle}
                    </CardDescription>
                  </div>
                  {project.liveUrl && (
                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-teal-600 shrink-0"
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title}`}
                      >
                        <ExternalLink className="size-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {project.description}
                </p>
              </CardContent>
              <CardFooter>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <Badge
                      key={t}
                      variant="secondary"
                      className="text-xs bg-gray-100 text-gray-600 hover:bg-teal-50 hover:text-teal-700 transition-colors"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
