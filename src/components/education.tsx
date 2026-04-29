"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/section-wrapper";
import { TiltCard } from "@/components/tilt-card";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

// Animated counter hook using ref to avoid setState in effect
function useAnimatedCounter(target: number, duration: number = 1500, isInView: boolean) {
  const [count, setCount] = useState(0);
  const hasAnimatedRef = useRef(false);

  const startAnimation = useCallback(() => {
    if (hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const startTime = Date.now();
    const startValue = 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // EaseOut cubic for satisfying feel
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (target - startValue) * eased;
      setCount(Math.round(current * 10) / 10);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [target, duration]);

  useEffect(() => {
    if (isInView) {
      startAnimation();
    }
  }, [isInView, startAnimation]);

  return count;
}

export function Education() {
  const counterRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(counterRef, { once: true, margin: "-50px" });
  const cgpa = useAnimatedCounter(9.4, 1500, isInView);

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
          <TiltCard maxTilt={6} scale={1.01} glareEnabled={true}>
            <div className="relative bg-[#1a1a2e] border-2 border-[#F64A71] p-6 sm:p-8 shadow-pixel pixel-corner">
              {/* Top accent bar — solid French Rose */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#F64A71]" />

              <div className="flex items-start gap-4">
                <motion.div
                  className="flex items-center justify-center size-12 bg-[#1a1a2e] border-2 border-[#F64A71] text-[#F64A71] shrink-0"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <GraduationCap className="size-6" />
                </motion.div>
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

                  {/* CGPA badge — animated counter */}
                  <div className="mt-4" ref={counterRef}>
                    <motion.span
                      className="inline-flex items-center px-3 py-2 bg-[#F64A71] border-2 border-[#CB2821] text-white font-bold text-xs shadow-pixel-sm neon-box-glow"
                      style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "9px" }}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0 0 12px #F64A71, 0 0 24px rgba(246, 74, 113, 0.5)",
                      }}
                    >
                      ★ CGPA: {cgpa.toFixed(1)} / 10 ★
                    </motion.span>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </SectionWrapper>
  );
}
