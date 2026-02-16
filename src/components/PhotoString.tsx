"use client";

import { cn } from "@/lib/utils";
import { motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const memories = [
  {
    id: 1,
    text: "Hành trình của chúng ta bắt đầu từ những điều giản đơn nhất...",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=600&auto=format&fit=crop",
    side: "right", // Photo on Right, String goes Right
    top: 15, // Percentage
  },
  {
    id: 2,
    text: "Mỗi bước đi cùng em là một kỷ niệm đáng nhớ.",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=600&auto=format&fit=crop",
    side: "left", // Photo on Left
    top: 40,
  },
  {
    id: 3,
    text: "Và anh tin rằng, tương lai phía trước sẽ còn rực rỡ hơn nữa.",
    image:
      "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=600&auto=format&fit=crop",
    side: "right",
    top: 65,
  },
  {
    id: 4,
    text: "Cảm ơn em đã luôn ở bên anh.",
    image:
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600&auto=format&fit=crop",
    side: "left",
    top: 90,
  },
];

export default function PhotoString() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Smooth scroll progress for path drawing
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 90,
  });

  // Path definition: Moves from center top to each photo center
  // ViewBox: 0 0 100 100 (relative coordinate system)
  // X: 0..100, Y: 0..100 (percentage of container height)
  // Photo positions:
  // Right: X=75 (approx), Left: X=25.
  // We construct a smooth bezier curve through these points.
  // M 50 0 Q 50 5, 50 10 (Start)
  // T 75 15 (Photo 1)
  // T 25 40 (Photo 2)
  // T 75 65 (Photo 3)
  // T 25 90 (Photo 4)
  // T 50 100 (End)

  // Actually, smooth curve C (cubic bezier) is better.
  // Let's manually tweak control points for "String dodging text".
  // If text is on Left (Photo Right), String swings Right.

  const pathD = `
    M 50 0 
    C 50 5, 75 5, 75 15
    C 75 25, 25 30, 25 40
    C 25 50, 75 55, 75 65
    C 75 75, 25 80, 25 90
    C 25 95, 50 95, 50 100
  `;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[250vh] md:h-[300vh] py-20 overflow-hidden"
    >
      {/* Dynamic SVG String */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {/* Glow Layer */}
          <motion.path
            d={pathD}
            fill="none"
            stroke="#FD5E53"
            strokeWidth="0.8"
            className="blur-md opacity-40"
            style={{ pathLength }}
          />
          {/* Main String */}
          <motion.path
            d={pathD}
            fill="none"
            stroke="#F7E7CE"
            strokeWidth="0.3" // Roughly 2-3px visual
            strokeDasharray="0.5 0.5" // Dashed string
            strokeLinecap="round"
            style={{ pathLength }}
          />
        </svg>
      </div>

      {/* Memories */}
      {memories.map((memory) => (
        <MemoryBlock key={memory.id} memory={memory} />
      ))}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function MemoryBlock({ memory }: { memory: any }) {
  const isRight = memory.side === "right";
  // If Photo is Right, it is at Left: 75% approx.
  // If Photo is Left, it is at Left: 25% approx.
  // We use standard percent positioning.

  return (
    <div
      className="absolute w-full px-4 md:px-12 flex items-center justify-center pointer-events-none"
      style={{ top: `${memory.top}%` }}
    >
      <div
        className={cn(
          "relative w-full max-w-5xl flex items-center",
          isRight ? "flex-row" : "flex-row-reverse",
        )}
      >
        {/* Text Side (Empty or Text?) 
              If Photo is Right, Text is Left.
          */}
        <motion.div
          className={cn(
            "w-1/2 p-4 md:p-12 pointer-events-auto",
            isRight ? "text-right" : "text-left",
          )}
          initial={{ opacity: 0, x: isRight ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ margin: "-100px" }}
        >
          <p className="text-xl md:text-3xl font-serif text-champagne-gold drop-shadow-lg leading-relaxed">
            {memory.text}
          </p>
        </motion.div>

        {/* Spacer for String */}
        <div className="w-0 md:w-24" />

        {/* Photo Side */}
        <div
          className={cn(
            "w-1/2 flex pointer-events-auto",
            isRight ? "justify-start pl-8" : "justify-end pr-8",
          )}
        >
          <motion.div
            initial={{ scale: 0, rotate: isRight ? 5 : -5 }}
            whileInView={{ scale: 1, rotate: isRight ? 3 : -3 }}
            whileHover={{ scale: 1.1, rotate: 0, zIndex: 50 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="relative group cursor-pointer"
          >
            {/* Polaroid Frame */}
            <div className="bg-white p-2 pb-8 md:p-3 md:pb-12 shadow-2xl skew-y-1 group-hover:skew-y-0 transition-transform duration-500">
              <div className="relative w-40 h-52 md:w-64 md:h-80 bg-gray-200 overflow-hidden">
                <Image
                  src={memory.image}
                  alt="Memory"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </div>

            {/* Tape or Clip at top */}
            <div className="absolute -top-4 w-12 h-4 bg-white/40 left-1/2 -translate-x-1/2 backdrop-blur-sm shadow-sm rotate-2" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
