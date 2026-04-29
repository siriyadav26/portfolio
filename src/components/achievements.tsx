"use client";

import { SectionWrapper } from "@/components/section-wrapper";
import { Trophy, ExternalLink } from "lucide-react";

export function Achievements() {
  return (
    <SectionWrapper id="achievements" className="py-20 bg-[#0f0f23] bg-dot-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#F64A71] mb-3"
            style={{ fontFamily: "var(--font-press-start-2p)" }}
          >
            ACHIEVEMENTS
          </h2>
          <div className="w-16 h-1 bg-[#F64A71] mx-auto" />
        </div>

        <div className="max-w-xl mx-auto">
          <div className="flex items-start gap-4 p-5 bg-[#1a1a2e] border-2 border-[#E97451] shadow-pixel-orange pixel-corner">
            {/* Trophy with neon glow */}
            <div className="flex items-center justify-center size-12 bg-[#0f0f23] border-2 border-[#E97451] text-[#E97451] shrink-0 neon-box-glow-orange">
              <Trophy className="size-6" />
            </div>
            <div className="flex-1">
              <h3
                className="font-bold text-[#e0e0e0] text-xs"
                style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "9px" }}
              >
                COMPETITIVE PROGRAMMING
              </h3>
              <p className="text-[#a0a0b0] text-sm mt-2 leading-relaxed">
                Active competitive programmer on LeetCode, consistently practicing
                Data Structures &amp; Algorithms to sharpen problem-solving skills and
                improve coding efficiency.
              </p>
              <a
                href="https://leetcode.com"
                target="_blank"
                rel="noopener noreferrer"
                className="retro-btn inline-flex items-center gap-2 mt-4 px-4 py-2 bg-[#E97451] border-2 border-[#CB2821] text-white text-[8px] font-bold shadow-pixel-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] transition-none"
                style={{ fontFamily: "var(--font-press-start-2p)" }}
              >
                <ExternalLink className="size-3" />
                LEETCODE
              </a>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
