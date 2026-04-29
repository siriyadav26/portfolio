"use client";

import { SectionWrapper } from "@/components/section-wrapper";
import { Trophy, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Achievements() {
  return (
    <SectionWrapper id="achievements" className="py-20 bg-gray-50/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Achievements
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="max-w-xl mx-auto">
          <div className="flex items-start gap-4 p-5 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-center size-12 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
              <Trophy className="size-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">
                Competitive Programming on LeetCode
              </h3>
              <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                Active competitive programmer on LeetCode, consistently practicing
                Data Structures & Algorithms to sharpen problem-solving skills and
                improve coding efficiency.
              </p>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="mt-3 border-teal-200 text-teal-700 hover:bg-teal-50"
              >
                <a
                  href="https://leetcode.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-3.5" />
                  Visit LeetCode
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
