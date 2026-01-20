"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

// Gallery items data
const galleryItems = [
  {
    id: 1,
    title: "Morphogenesis",
    subtitle: "形态发生",
    gradient: "linear-gradient(135deg, #2C3E2E 0%, #4A6B4E 50%, #2C3E2E 100%)",
  },
  {
    id: 2,
    title: "Symbiosis",
    subtitle: "共生",
    gradient: "linear-gradient(135deg, #4A6B4E 0%, #C65D3B 50%, #4A6B4E 100%)",
  },
  {
    id: 3,
    title: "Emergence",
    subtitle: "涌现",
    gradient: "linear-gradient(135deg, #E8E4F0 0%, #D4E5F7 50%, #F0E8F5 100%)",
  },
  {
    id: 4,
    title: "Metabolism",
    subtitle: "新陈代谢",
    gradient: "linear-gradient(135deg, #C65D3B 0%, #2C3E2E 50%, #C65D3B 100%)",
  },
  {
    id: 5,
    title: "Homeostasis",
    subtitle: "稳态",
    gradient: "linear-gradient(135deg, #2C3E2E 0%, #E8E4F0 50%, #2C3E2E 100%)",
  },
];

function GalleryCard({ 
  item, 
  index 
}: { 
  item: typeof galleryItems[0]; 
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: false, amount: 0.3 });

  return (
    <motion.div
      ref={cardRef}
      className="flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[50vw] lg:w-[40vw] xl:w-[35vw] h-[50vh] sm:h-[55vh] md:h-[65vh] lg:h-[70vh] relative group"
      initial={{ opacity: 0, x: 100 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1,
        ease: [0.215, 0.61, 0.355, 1] 
      }}
      data-cursor="pointer"
    >
      {/* Card Container */}
      <div className="relative w-full h-full overflow-hidden rounded-2xl">
        {/* Background Gradient / Placeholder */}
        <div 
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110"
          style={{ background: item.gradient }}
        />

        {/* Animated organic shape overlay */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(ellipse at ${30 + index * 10}% ${40 + index * 5}%, rgba(253, 252, 248, 0.4) 0%, transparent 50%)`,
          }}
        />

        {/* Glass overlay on hover */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "rgba(253, 252, 248, 0.1)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
        />

        {/* Content */}
        <div className="absolute inset-0 p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-between">
          {/* Top - Number */}
          <div className="flex justify-between items-start">
            <span 
              className="text-sm tracking-[0.3em] text-white/50"
              style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
            >
              {String(item.id).padStart(2, "0")}
            </span>
            
            {/* Arrow indicator */}
            <motion.div
              className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              whileHover={{ scale: 1.1 }}
            >
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                className="text-white -rotate-45"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={1.5} 
                  d="M5 12h14M12 5l7 7-7 7" 
                />
              </svg>
            </motion.div>
          </div>

          {/* Bottom - Title */}
          <div>
            <motion.h3
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white font-light mb-2"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              {item.title}
            </motion.h3>
            <p 
              className="text-xs sm:text-sm tracking-[0.15em] md:tracking-[0.2em] text-white/60"
              style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
            >
              {item.subtitle}
            </p>
          </div>
        </div>

        {/* Border */}
        <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-white/30 transition-colors duration-500" />
      </div>
    </motion.div>
  );
}

export default function GallerySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Transform vertical scroll to horizontal movement
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(galleryItems.length - 1) * 40}%`]
  );

  return (
    <section
      ref={containerRef}
      className="relative h-[300vh]"
      style={{ backgroundColor: "#FDFCF8" }}
    >
      {/* Sticky container for horizontal scroll effect */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        {/* Section Header */}
        <div className="px-6 md:px-12 lg:px-24 mb-8 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs tracking-[0.4em] uppercase text-[#C65D3B]">
              Section 03
            </span>
            <h2 
              className="text-3xl md:text-4xl lg:text-5xl text-[#2C3E2E] mt-4"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              展览作品
            </h2>
            <p 
              className="text-sm text-[#2C3E2E]/50 mt-2 tracking-wide"
              style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
            >
              Artworks · 5 件数字生命体
            </p>
          </motion.div>
        </div>

        {/* Horizontal Scroll Container */}
        <motion.div
          ref={scrollContainerRef}
          className="flex gap-6 md:gap-8 pl-6 md:pl-12 lg:pl-24"
          style={{ x }}
        >
          {galleryItems.map((item, index) => (
            <GalleryCard key={item.id} item={item} index={index} />
          ))}
          
          {/* End spacer */}
          <div className="flex-shrink-0 w-[20vw]" />
        </motion.div>

        {/* Progress indicator */}
        <div className="absolute bottom-12 left-6 md:left-12 lg:left-24 flex items-center gap-4">
          <div className="w-32 md:w-48 h-px bg-[#2C3E2E]/10 relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-[#2C3E2E]"
              style={{ 
                width: "100%",
                scaleX: scrollYProgress,
                transformOrigin: "left",
              }}
            />
          </div>
          <motion.span 
            className="text-xs text-[#2C3E2E]/50 tracking-wider"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            {/* Dynamic counter would go here */}
            滑动探索
          </motion.span>
        </div>
      </div>
    </section>
  );
}
