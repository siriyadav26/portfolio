"use client";

import { motion } from "framer-motion";
import { Linkedin, Github, Mail, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f0f23] border-t-2 border-[#F64A71] mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[#a0a0b0] text-xs">
            <span>&copy; {currentYear} Siri V.</span>
            <span className="text-[#2a2a4a]">|</span>
            <span>Built with</span>
            <motion.span
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Heart className="size-3 text-[#F64A71] fill-[#F64A71] inline" />
            </motion.span>
            <span>using Next.js &amp; Tailwind CSS</span>
          </div>

          <div className="flex items-center gap-2">
            {[
              { icon: Mail, href: "mailto:yadavsiri74@gmail.com", label: "Email" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/siri-v-416457313", label: "LinkedIn" },
              { icon: Github, href: "https://github.com/siriyadav26", label: "GitHub" },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center justify-center size-9 bg-[#1a1a2e] border-2 border-[#2a2a4a] text-[#a0a0b0] hover:text-[#F64A71] hover:border-[#F64A71] transition-none"
                aria-label={item.label}
                whileHover={{
                  scale: 1.15,
                  y: -2,
                  boxShadow: "0 0 8px #F64A71, 0 0 16px rgba(246, 74, 113, 0.3)",
                }}
                whileTap={{ scale: 0.9 }}
              >
                <item.icon className="size-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
