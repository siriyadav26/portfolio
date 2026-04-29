"use client";

import { SectionWrapper } from "@/components/section-wrapper";
import { Code, Server, Lightbulb } from "lucide-react";

export function About() {
  return (
    <SectionWrapper id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-teal-50/30 rounded-2xl p-6 sm:p-8 border border-gray-100">
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              Computer Science undergraduate with strong foundations in data
              structures, algorithms, and backend development. Experienced in
              building full-stack applications using the MERN stack and deploying
              scalable web applications. Strong interest in backend systems,
              scalable architecture, and problem solving.
            </p>
            <p className="text-gray-600 leading-relaxed">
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

          {/* Highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center size-10 rounded-lg bg-teal-50 text-teal-600 shrink-0">
                <Code className="size-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">Full-Stack Development</h3>
                <p className="text-gray-500 text-xs mt-1">
                  Building end-to-end web applications with the MERN stack
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center size-10 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                <Server className="size-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">Backend Engineering</h3>
                <p className="text-gray-500 text-xs mt-1">
                  Designing scalable APIs, rate limiting, and system architecture
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center size-10 rounded-lg bg-teal-50 text-teal-600 shrink-0">
                <Lightbulb className="size-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">Problem Solving</h3>
                <p className="text-gray-500 text-xs mt-1">
                  Strong foundation in DSA with active competitive programming
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
