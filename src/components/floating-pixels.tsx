"use client";

import { motion } from "framer-motion";

interface PixelShape {
  grid: number[];
  cols: number;
  rows: number;
  color: string;
  size: number; // size of each cell in px
}

const shapes: (PixelShape & {
  initialX: string;
  initialY: string;
  duration: number;
  delay: number;
  swayAmount: number;
  rotateDuration: number;
})[] = [
  {
    // Star shape
    grid: [
      0, 0, 1, 0, 0,
      0, 1, 1, 1, 0,
      1, 1, 1, 1, 1,
      0, 1, 1, 1, 0,
      0, 0, 1, 0, 0,
    ],
    cols: 5,
    rows: 5,
    color: "#F64A71",
    size: 4,
    initialX: "10%",
    initialY: "20%",
    duration: 6,
    delay: 0,
    swayAmount: 8,
    rotateDuration: 20,
  },
  {
    // Heart shape
    grid: [
      0, 1, 1, 0, 0,
      1, 1, 1, 1, 0,
      1, 1, 1, 1, 1,
      0, 1, 1, 1, 0,
      0, 0, 1, 0, 0,
    ],
    cols: 5,
    rows: 5,
    color: "#E97451",
    size: 3,
    initialX: "80%",
    initialY: "30%",
    duration: 7,
    delay: 1,
    swayAmount: 6,
    rotateDuration: 25,
  },
  {
    // Diamond shape
    grid: [
      0, 0, 1, 0, 0,
      0, 1, 1, 1, 0,
      1, 1, 1, 1, 1,
      0, 1, 1, 1, 0,
      0, 0, 1, 0, 0,
    ],
    cols: 5,
    rows: 5,
    color: "#CB2821",
    size: 3,
    initialX: "50%",
    initialY: "60%",
    duration: 8,
    delay: 2,
    swayAmount: 10,
    rotateDuration: 30,
  },
  {
    // Small cross
    grid: [
      0, 1, 0,
      1, 1, 1,
      0, 1, 0,
    ],
    cols: 3,
    rows: 3,
    color: "#F64A71",
    size: 4,
    initialX: "25%",
    initialY: "70%",
    duration: 5.5,
    delay: 0.5,
    swayAmount: 7,
    rotateDuration: 18,
  },
  {
    // Small dot cluster
    grid: [
      1, 1, 0,
      1, 1, 0,
      0, 0, 1,
    ],
    cols: 3,
    rows: 3,
    color: "#E97451",
    size: 3,
    initialX: "70%",
    initialY: "50%",
    duration: 6.5,
    delay: 1.5,
    swayAmount: 5,
    rotateDuration: 22,
  },
  {
    // Tiny star
    grid: [
      0, 1, 0,
      1, 1, 1,
      0, 1, 0,
    ],
    cols: 3,
    rows: 3,
    color: "#F64A71",
    size: 4,
    initialX: "90%",
    initialY: "15%",
    duration: 7.5,
    delay: 3,
    swayAmount: 9,
    rotateDuration: 28,
  },
  {
    // Plus shape
    grid: [
      0, 0, 1, 0, 0,
      0, 0, 1, 0, 0,
      1, 1, 1, 1, 1,
      0, 0, 1, 0, 0,
      0, 0, 1, 0, 0,
    ],
    cols: 5,
    rows: 5,
    color: "#CB2821",
    size: 3,
    initialX: "40%",
    initialY: "40%",
    duration: 9,
    delay: 2.5,
    swayAmount: 6,
    rotateDuration: 35,
  },
  {
    // Small square
    grid: [
      1, 1,
      1, 1,
    ],
    cols: 2,
    rows: 2,
    color: "#E97451",
    size: 4,
    initialX: "60%",
    initialY: "80%",
    duration: 5,
    delay: 0.8,
    swayAmount: 4,
    rotateDuration: 15,
  },
];

function PixelShapeRenderer({ shape }: { shape: typeof shapes[number] }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: shape.initialX,
        top: shape.initialY,
        zIndex: 1,
      }}
      animate={{
        y: [-20, 20, -20],
        x: [-shape.swayAmount, shape.swayAmount, -shape.swayAmount],
        rotate: [0, 360],
      }}
      transition={{
        y: {
          duration: shape.duration,
          repeat: Infinity,
          ease: "easeInOut",
        },
        x: {
          duration: shape.duration * 1.3,
          repeat: Infinity,
          ease: "easeInOut",
        },
        rotate: {
          duration: shape.rotateDuration,
          repeat: Infinity,
          ease: "linear",
        },
        delay: shape.delay,
      }}
    >
      <div
        className="grid gap-[1px]"
        style={{
          gridTemplateColumns: `repeat(${shape.cols}, ${shape.size}px)`,
          gridTemplateRows: `repeat(${shape.rows}, ${shape.size}px)`,
        }}
      >
        {shape.grid.map((cell, i) => (
          <div
            key={i}
            style={{
              width: shape.size,
              height: shape.size,
              backgroundColor: cell ? shape.color : "transparent",
              opacity: cell ? 0.6 : 0,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

export function FloatingPixels() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {shapes.map((shape, i) => (
        <PixelShapeRenderer key={i} shape={shape} />
      ))}
    </div>
  );
}
