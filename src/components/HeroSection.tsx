"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import dynamic from "next/dynamic";

// Dynamically import FluidBackground to avoid SSR issues with Three.js
const FluidBackground = dynamic(() => import("./FluidBackground"), {
  ssr: false,
});

// Text animation variants
const letterVariants: Variants = {
  hidden: { 
    y: 100, 
    opacity: 0,
    rotateX: -90,
  },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: {
      delay: i * 0.08,
      duration: 1.2,
      ease: [0.215, 0.61, 0.355, 1] as const,
    },
  }),
};

const subtitleVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      delay: 1.2,
      duration: 0.8,
      ease: [0.215, 0.61, 0.355, 1] as const,
    },
  },
};

const scrollIndicatorVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 2,
      duration: 0.6,
    },
  },
  bounce: {
    y: [0, 10, 0],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax effects
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const subtitleY = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);

  const title = "BIOS";

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: "#FDFCF8" }}
    >
      {/* Fluid WebGL Background */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y: backgroundY }}
      >
        <FluidBackground />
      </motion.div>

      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, rgba(253, 252, 248, 0.3) 70%, rgba(253, 252, 248, 0.8) 100%)",
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 w-full px-4 md:px-8">
        {/* Navigation hint - top left */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute top-8 left-8 md:left-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#2C3E2E]/60 font-medium">
            2026 展览
          </p>
        </motion.div>

        {/* Date - top right */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute top-8 right-8 md:right-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#2C3E2E]/60 font-medium">
            03.15 — 09.20
          </p>
        </motion.div>

        {/* Main Title - Massive Typography */}
        <motion.div
          className="flex justify-center items-center overflow-hidden px-4"
          style={{ y: titleY, opacity: titleOpacity }}
        >
          <h1 className="flex perspective-[1000px]">
            {title.split("").map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={letterVariants}
                className="inline-block text-[18vw] sm:text-[16vw] md:text-[14vw] lg:text-[12vw] xl:text-[10vw] font-bold tracking-[-0.02em] text-[#2C3E2E]"
                style={{
                  fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                  transformStyle: "preserve-3d",
                }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          className="text-center mt-6 md:mt-8 px-4"
          style={{ y: subtitleY }}
        >
          <motion.p
            initial="hidden"
            animate="visible"
            variants={subtitleVariants}
            className="text-base sm:text-lg md:text-xl lg:text-2xl tracking-[0.1em] md:tracking-[0.15em] text-[#2C3E2E]/80 font-light"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            在后数字时代重塑生命
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="text-xs sm:text-sm tracking-[0.2em] md:tracking-[0.25em] uppercase text-[#2C3E2E]/50 mt-3 md:mt-4"
          >
            Digital Nature
          </motion.p>
        </motion.div>

        {/* Decorative Elements - Broken Grid Style */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.8, duration: 1.2, ease: [0.215, 0.61, 0.355, 1] }}
          className="absolute left-[10%] top-[30%] w-px h-32 bg-gradient-to-b from-transparent via-[#2C3E2E]/30 to-transparent origin-top hidden md:block"
        />
        
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 2, duration: 1.2, ease: [0.215, 0.61, 0.355, 1] }}
          className="absolute right-[15%] bottom-[25%] w-24 h-px bg-gradient-to-r from-transparent via-[#C65D3B]/40 to-transparent origin-right hidden md:block"
        />
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        initial="hidden"
        animate={["visible", "bounce"]}
        variants={scrollIndicatorVariants}
      >
        <span className="text-xs tracking-[0.3em] uppercase text-[#2C3E2E]/50">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#2C3E2E]/50 to-transparent" />
      </motion.div>

      {/* Corner Accent */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-8 right-8 md:bottom-16 md:right-16"
      >
        <div className="w-3 h-3 rounded-full bg-[#C65D3B]" />
      </motion.div>
    </section>
  );
}
