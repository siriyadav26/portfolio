"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const TRAIL_COUNT = 5;
const TRAIL_COLORS = ["#F64A71", "#E97451", "#CB2821", "#F64A71", "#E97451"];

interface TrailPoint {
  id: number;
  x: number;
  y: number;
  color: string;
}

export function CursorTrail() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [trails, setTrails] = useState<TrailPoint[]>([]);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 300, damping: 20 });
  const springY = useSpring(cursorY, { stiffness: 300, damping: 20 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    // Use callback pattern to set initial value from the media query listener
    const checkMobile = (e: MediaQueryListEvent | MediaQueryList) => {
      setIsMobile(!e.matches);
    };
    // Set initial value via the same handler path
    checkMobile(mediaQuery);

    const handleChange = (e: MediaQueryListEvent) => {
      checkMobile(e);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);

      setTrails((prev) => {
        const newTrails = [
          { id: Date.now(), x: e.clientX, y: e.clientY, color: TRAIL_COLORS[0] },
          ...prev.slice(0, TRAIL_COUNT - 1),
        ];
        return newTrails.map((t, i) => ({
          ...t,
          color: TRAIL_COLORS[i % TRAIL_COLORS.length],
        }));
      });
    },
    [cursorX, cursorY]
  );

  useEffect(() => {
    if (isMobile) return;
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove, isMobile]);

  useEffect(() => {
    if (isMobile) return;
    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    return () => {
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]" aria-hidden="true">
      {/* Main cursor follower */}
      <motion.div
        className="fixed top-0 left-0"
        style={{
          x: springX,
          y: springY,
          opacity: isVisible ? 1 : 0,
        }}
      >
        <div
          className="size-2 -translate-x-1/2 -translate-y-1/2"
          style={{ backgroundColor: "#F64A71" }}
        />
      </motion.div>

      {/* Trail elements */}
      {trails.map((trail, i) => (
        <motion.div
          key={trail.id}
          className="fixed top-0 left-0"
          initial={{ opacity: 0.7 - i * 0.12, scale: 1 - i * 0.15 }}
          animate={{
            opacity: 0,
            scale: 0,
            x: trail.x - 3,
            y: trail.y - 3,
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            width: Math.max(6 - i * 1, 2),
            height: Math.max(6 - i * 1, 2),
            backgroundColor: trail.color,
          }}
        />
      ))}
    </div>
  );
}
