"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView, type MotionValue } from "framer-motion";

// Manifesto text content
const manifestoLines = [
  "我们站在一个临界点上，",
  "数字与自然的边界正在消融。",
  "",
  "在这个展览中，",
  "建筑成为了呼吸的有机体，",
  "代码编织成了生命的脉络。",
  "",
  "BIOS 不仅是一个展览，",
  "它是一种对话——",
  "关于我们如何在后数字时代",
  "重新定义「自然」的本质。",
  "",
  "当硅基与碳基相遇，",
  "当算法与叶脉交织，",
  "新的生命形态正在觉醒。",
];

// Word component with scroll-triggered color transition
function AnimatedLine({ 
  line, 
  index, 
  progress 
}: { 
  line: string; 
  index: number;
  progress: MotionValue<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-20% 0px -20% 0px" });
  
  // Calculate when this line should transition based on its position
  const lineProgress = useTransform(
    progress,
    [index * 0.05, index * 0.05 + 0.1],
    [0, 1]
  );

  const color = useTransform(
    lineProgress,
    [0, 1],
    ["rgba(44, 62, 46, 0.15)", "rgba(44, 62, 46, 1)"]
  );

  if (line === "") {
    return <div className="h-6 sm:h-8 md:h-10 lg:h-12" />;
  }

  return (
    <motion.div
      ref={ref}
      className="overflow-hidden"
      initial={{ y: 50, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
    >
      <motion.p
        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-light leading-[1.3] sm:leading-[1.35] tracking-tight"
        style={{ 
          color,
          fontFamily: "var(--font-playfair), 'Playfair Display', serif",
        }}
      >
        {line}
      </motion.p>
    </motion.div>
  );
}

// Large decorative quote mark
function QuoteMark({ position }: { position: "start" | "end" }) {
  const openQuote = "\u201C";
  const closeQuote = "\u201D";
  
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 0.1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`absolute text-[20rem] md:text-[30rem] text-[#2C3E2E] font-serif leading-none pointer-events-none select-none z-0 ${
        position === "start" 
          ? "-top-20 -left-10 md:-left-20" 
          : "bottom-0 -right-10 md:-right-20"
      }`}
      style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
    >
      {position === "start" ? openQuote : closeQuote}
    </motion.span>
  );
}

export default function ManifestoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax for decorative elements
  const decorY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const decorOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[200vh] py-20 sm:py-24 md:py-32 lg:py-48 xl:py-64 overflow-hidden"
      style={{ backgroundColor: "#FDFCF8" }}
    >
      {/* Background Decorative Elements */}
      <motion.div
        className="absolute top-0 right-0 w-1/3 h-full pointer-events-none"
        style={{ y: decorY, opacity: decorOpacity }}
      >
        <div 
          className="absolute top-[20%] right-[10%] w-64 h-64 rounded-full organic-blob"
          style={{
            background: "linear-gradient(135deg, rgba(44, 62, 46, 0.03) 0%, rgba(198, 93, 59, 0.02) 100%)",
          }}
        />
        <div 
          className="absolute top-[60%] right-[25%] w-32 h-32 rounded-full organic-blob"
          style={{
            background: "linear-gradient(135deg, rgba(198, 93, 59, 0.05) 0%, rgba(44, 62, 46, 0.02) 100%)",
            animationDelay: "-4s",
          }}
        />
      </motion.div>

      {/* Right side vertical text */}
      <motion.div
        className="absolute right-4 md:right-8 lg:right-16 top-1/2 -translate-y-1/2 hidden lg:block"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <p 
          className="text-xs tracking-[0.5em] uppercase text-[#2C3E2E]/30 vertical-text"
          style={{ 
            writingMode: "vertical-rl",
            textOrientation: "mixed",
          }}
        >
          Manifesto · 宣言 · 2026
        </p>
      </motion.div>

      {/* Main Content Container - Broken Grid */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
        {/* Quote marks */}
        <QuoteMark position="start" />
        
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-12 md:mb-16 lg:mb-24"
        >
          <span className="text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase text-[#C65D3B]">
            Section 02
          </span>
          <div className="w-12 sm:w-16 h-px bg-[#C65D3B]/30 mt-3 sm:mt-4" />
        </motion.div>

        {/* Manifesto Text */}
        <div className="space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6 relative z-10">
          {manifestoLines.map((line, index) => (
            <AnimatedLine
              key={index}
              line={line}
              index={index}
              progress={scrollYProgress}
            />
          ))}
        </div>

        <QuoteMark position="end" />

        {/* Bottom signature */}
        <motion.div
          className="mt-16 sm:mt-20 md:mt-24 lg:mt-32 xl:mt-48 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 relative z-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-2 h-2 rounded-full bg-[#C65D3B] flex-shrink-0" />
            <p className="text-xs sm:text-sm text-[#2C3E2E]/50 tracking-wide whitespace-nowrap">
              策展团队
            </p>
          </div>
          
          <p 
            className="text-xs sm:text-sm md:text-base text-[#2C3E2E]/70 italic whitespace-nowrap"
            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
          >
            — BIOS 创意实验室
          </p>
        </motion.div>
      </div>

      {/* Decorative line */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-px"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.215, 0.61, 0.355, 1] }}
        style={{
          background: "linear-gradient(90deg, transparent, rgba(44, 62, 46, 0.1), transparent)",
          transformOrigin: "center",
        }}
      />
    </section>
  );
}
