"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
  glareEnabled?: boolean;
  springConfig?: { stiffness: number; damping: number };
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 8,
  scale = 1.02,
  glareEnabled = true,
  springConfig = { stiffness: 300, damping: 20 },
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const springGlareX = useSpring(glareX, springConfig);
  const springGlareY = useSpring(glareY, springConfig);

  const motionScale = useMotionValue(1);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      const percentX = mouseX / (rect.width / 2);
      const percentY = mouseY / (rect.height / 2);

      rotateY.set(percentX * maxTilt);
      rotateX.set(-percentY * maxTilt);

      // Glare position as percentage
      const glarePercentX = ((e.clientX - rect.left) / rect.width) * 100;
      const glarePercentY = ((e.clientY - rect.top) / rect.height) * 100;
      glareX.set(glarePercentX);
      glareY.set(glarePercentY);

      motionScale.set(scale);
    },
    [maxTilt, scale, rotateX, rotateY, glareX, glareY, motionScale]
  );

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    motionScale.set(scale);
  }, [scale, motionScale]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
    motionScale.set(1);
  }, [rotateX, rotateY, glareX, glareY, motionScale]);

  const glareBackground = useTransform(
    [springGlareX, springGlareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.12) 0%, transparent 60%)`
  );

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
        rotateX: springRotateX,
        rotateY: springRotateY,
        scale: motionScale,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {/* Glare overlay */}
      {glareEnabled && isHovered && (
        <motion.div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: glareBackground,
            borderRadius: "inherit",
          }}
        />
      )}
    </motion.div>
  );
}
