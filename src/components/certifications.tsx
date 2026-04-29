"use client";

import { SectionWrapper } from "@/components/section-wrapper";
import { Button } from "@/components/ui/button";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Princeton Data Science",
    link: "https://drive.google.com/file/d/1mrILcIdQVlbVJUkEAB4QRtpuhE42DUgY/view",
  },
  {
    title: "Web Development Certificate - Apna College",
    link: "https://drive.google.com/file/d/1XDQY5V_VPP3d8-mJYQfZbMDQDuFJRX4y/view",
  },
  {
    title: "Cybersecurity Certificate - CISCO Networking Academy",
    link: "https://drive.google.com/file/d/1Gv2NF-YVPcZpXDbVNvHIAtSuOgrJFk_q/view",
  },
];

export function Certifications() {
  return (
    <SectionWrapper id="certifications" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Certifications
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="max-w-2xl mx-auto space-y-4">
          {certifications.map((cert, index) => (
            <div
              key={cert.title}
              className="flex items-center gap-4 p-4 sm:p-5 rounded-xl bg-gray-50 border border-gray-100 hover:shadow-sm transition-shadow group"
            >
              <div className="flex items-center justify-center size-10 rounded-lg bg-teal-50 text-teal-600 shrink-0">
                <Award className="size-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                  {cert.title}
                </h3>
              </div>
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-teal-600 shrink-0"
              >
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${cert.title} certificate`}
                >
                  <ExternalLink className="size-4" />
                  <span className="hidden sm:inline ml-1">View</span>
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
