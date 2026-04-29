"use client";

import { SectionWrapper } from "@/components/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export function Education() {
  return (
    <SectionWrapper id="education" className="py-20 bg-gray-50/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Education
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="relative bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 hover:shadow-md transition-shadow">
            {/* Accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-t-2xl" />

            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center size-12 rounded-xl bg-teal-50 text-teal-600 shrink-0">
                <GraduationCap className="size-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900">
                  B.Tech in Computer Science Engineering
                </h3>
                <p className="text-teal-600 font-medium mt-1">
                  JSSATE, Bangalore, Karnataka
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="size-3.5" />
                    June 2023 — June 2027
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="size-3.5" />
                    Bangalore, India
                  </span>
                </div>

                <div className="mt-4">
                  <Badge className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white border-0 text-sm px-3 py-1">
                    CGPA: 9.4 / 10
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
