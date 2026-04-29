"use client";

import { SectionWrapper } from "@/components/section-wrapper";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export function Education() {
  return (
    <SectionWrapper id="education" className="py-20 bg-[#0f0f23] bg-dot-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#F64A71] mb-3"
            style={{ fontFamily: "var(--font-press-start-2p)" }}
          >
            EDUCATION
          </h2>
          <div className="w-16 h-1 bg-[#F64A71] mx-auto" />
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="relative bg-[#1a1a2e] border-2 border-[#F64A71] p-6 sm:p-8 shadow-pixel pixel-corner">
            {/* Top accent bar — solid French Rose */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#F64A71]" />

            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center size-12 bg-[#1a1a2e] border-2 border-[#F64A71] text-[#F64A71] shrink-0">
                <GraduationCap className="size-6" />
              </div>
              <div className="flex-1">
                <h3
                  className="text-[#e0e0e0] font-bold text-sm sm:text-base"
                  style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "10px" }}
                >
                  B.Tech in Computer Science Engineering
                </h3>
                <p className="text-[#E97451] font-bold mt-2 text-sm">
                  JSSATE, Bangalore, Karnataka
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-3 text-sm text-[#a0a0b0]">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="size-3.5 text-[#F64A71]" />
                    June 2023 — June 2027
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-[#E97451]" />
                    Bangalore, India
                  </span>
                </div>

                {/* CGPA badge — pixel style achievement */}
                <div className="mt-4">
                  <span
                    className="inline-flex items-center px-3 py-2 bg-[#F64A71] border-2 border-[#CB2821] text-white font-bold text-xs shadow-pixel-sm neon-box-glow"
                    style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "9px" }}
                  >
                    ★ CGPA: 9.4 / 10 ★
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
