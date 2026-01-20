"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

// Magnetic Button Component
function MagneticButton({ 
  children, 
  className = "" 
}: { 
  children: React.ReactNode;
  className?: string;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    // Magnetic pull strength
    const magnetStrength = 0.35;
    
    x.set(distanceX * magnetStrength);
    y.set(distanceY * magnetStrength);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.button
      ref={buttonRef}
      className={className}
      style={{ x: xSpring, y: ySpring }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      data-cursor="pointer"
    >
      {children}
    </motion.button>
  );
}

export default function FooterSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");

  return (
    <footer
      ref={containerRef}
      className="relative min-h-[80vh] flex flex-col justify-between overflow-hidden"
      style={{ backgroundColor: "#2C3E2E" }}
    >
      {/* Background organic shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute -top-1/4 -right-1/4 w-[60vw] h-[60vw] rounded-full organic-blob opacity-10"
          style={{
            background: "radial-gradient(circle, rgba(253, 252, 248, 0.3) 0%, transparent 70%)",
          }}
        />
        <div 
          className="absolute -bottom-1/4 -left-1/4 w-[50vw] h-[50vw] rounded-full organic-blob opacity-5"
          style={{
            background: "radial-gradient(circle, rgba(198, 93, 59, 0.5) 0%, transparent 70%)",
            animationDelay: "-3s",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center px-6 py-24">
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#FDFCF8] font-light leading-tight mb-4 md:mb-6"
            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
          >
            加入我们的
            <br />
            <span className="italic">数字觉醒</span>
          </h2>
          <p 
            className="text-[#FDFCF8]/60 text-base sm:text-lg md:text-xl"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            2026年3月15日 — 9月20日
          </p>
        </motion.div>

        {/* Magnetic Ticket Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="mb-12 md:mb-20"
        >
          <MagneticButton
            className="w-32 h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full bg-[#C65D3B] text-[#FDFCF8] flex flex-col items-center justify-center gap-1 sm:gap-2 transition-colors duration-300 hover:bg-[#D06A48]"
          >
            <span 
              className="text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase"
              style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
            >
              获取
            </span>
            <span 
              className="text-xl sm:text-2xl md:text-3xl font-light"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              门票
            </span>
          </MagneticButton>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="w-full max-w-md"
        >
          <p 
            className="text-[#FDFCF8]/40 text-xs tracking-[0.3em] uppercase text-center mb-4"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            订阅展讯
          </p>
          <div className="flex border-b border-[#FDFCF8]/20 focus-within:border-[#FDFCF8]/50 transition-colors">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 bg-transparent text-[#FDFCF8] py-4 outline-none placeholder:text-[#FDFCF8]/30"
              style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
            />
            <button 
              className="px-4 text-[#C65D3B] hover:text-[#FDFCF8] transition-colors"
              data-cursor="pointer"
            >
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={1.5} 
                  d="M5 12h14M12 5l7 7-7 7" 
                />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-[#FDFCF8]/10">
        <div className="px-6 md:px-12 lg:px-24 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span 
              className="text-2xl text-[#FDFCF8]"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              BIOS
            </span>
          </motion.div>

          {/* Links */}
          <div className="flex gap-8">
            {["关于", "位置", "联系", "新闻"].map((link, index) => (
              <motion.a
                key={link}
                href="#"
                className="text-sm text-[#FDFCF8]/50 hover:text-[#FDFCF8] transition-colors tracking-wide"
                style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index, duration: 0.4 }}
                data-cursor="pointer"
              >
                {link}
              </motion.a>
            ))}
          </div>

          {/* Social */}
          <div className="flex gap-4">
            {["Instagram", "Twitter", "WeChat"].map((social, index) => (
              <motion.a
                key={social}
                href="#"
                className="text-xs text-[#FDFCF8]/40 hover:text-[#FDFCF8] transition-colors tracking-[0.2em] uppercase"
                style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + 0.1 * index, duration: 0.4 }}
                data-cursor="pointer"
              >
                {social}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="px-6 md:px-12 lg:px-24 py-4 border-t border-[#FDFCF8]/5">
          <p 
            className="text-xs text-[#FDFCF8]/30 text-center"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            © 2026 BIOS: Digital Nature. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
