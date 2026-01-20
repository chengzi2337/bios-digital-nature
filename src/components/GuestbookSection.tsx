"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

interface Message {
  id: number;
  name: string;
  message: string;
  createdAt: string;
}

export default function GuestbookSection() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const decorY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  // 获取留言
  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/guestbook");
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // 提交留言
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), message: message.trim() }),
      });

      if (res.ok) {
        const newMessage = await res.json();
        setMessages((prev) => [newMessage, ...prev]);
        setName("");
        setMessage("");
      }
    } catch (error) {
      console.error("Failed to submit message:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 格式化时间
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("zh-CN", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-20 sm:py-24 md:py-32 lg:py-40 overflow-hidden"
      style={{ backgroundColor: "#FDFCF8" }}
    >
      {/* Background decoration - matching other sections */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-[10%] -right-[15%] w-[50vw] h-[50vw] rounded-full organic-blob opacity-[0.03]"
          style={{
            background: "radial-gradient(circle, rgba(44, 62, 46, 0.5) 0%, transparent 70%)",
            y: decorY,
          }}
        />
        <motion.div
          className="absolute top-[60%] -left-[10%] w-[40vw] h-[40vw] rounded-full organic-blob opacity-[0.04]"
          style={{
            background: "radial-gradient(circle, rgba(198, 93, 59, 0.4) 0%, transparent 70%)",
            animationDelay: "-4s",
            y: decorY,
          }}
        />
      </div>

      {/* Right side vertical text - like ManifestoSection */}
      <motion.div
        className="absolute right-4 md:right-8 lg:right-16 top-1/2 -translate-y-1/2 hidden lg:block"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <p
          className="text-xs tracking-[0.5em] uppercase text-[#2C3E2E]/20"
          style={{
            writingMode: "vertical-rl",
            textOrientation: "mixed",
          }}
        >
          Guestbook · 留言簿 · 2026
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24">
        {/* Section Header - matching ManifestoSection style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16 lg:mb-20"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-[#C65D3B]">
            Section 04
          </span>
          <div className="w-16 h-px bg-[#C65D3B]/30 mt-4 mb-8" />
          <h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#2C3E2E] font-light leading-tight"
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
            }}
          >
            留下你的
            <br />
            <span className="italic text-[#2C3E2E]/80">数字印记</span>
          </h2>
          <p
            className="text-[#2C3E2E]/50 text-base sm:text-lg mt-6 max-w-xl"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            在这片数字自然中，每一条留言都是一颗独特的种子，
            等待在虚拟与现实的交界处生根发芽。
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 xl:gap-24">
          {/* Left Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name Input - Minimalist style */}
              <div className="group">
                <label
                  htmlFor="name"
                  className="block text-xs tracking-[0.3em] uppercase text-[#2C3E2E]/40 mb-3"
                  style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
                >
                  你的名字
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={50}
                  placeholder="匿名旅人"
                  className="w-full bg-transparent border-b-2 border-[#2C3E2E]/10 px-0 py-4 text-lg text-[#2C3E2E] placeholder:text-[#2C3E2E]/20 focus:outline-none focus:border-[#C65D3B]/50 transition-colors"
                  style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
                />
              </div>

              {/* Message Input */}
              <div className="group">
                <label
                  htmlFor="message"
                  className="block text-xs tracking-[0.3em] uppercase text-[#2C3E2E]/40 mb-3"
                  style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
                >
                  留言内容
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={500}
                  rows={4}
                  placeholder="在后数字时代，你想说些什么..."
                  className="w-full bg-transparent border-b-2 border-[#2C3E2E]/10 px-0 py-4 text-lg text-[#2C3E2E] placeholder:text-[#2C3E2E]/20 focus:outline-none focus:border-[#C65D3B]/50 transition-colors resize-none"
                  style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-[#2C3E2E]/30">
                    {message.length}/500
                  </span>
                </div>
              </div>

              {/* Submit Button - Magnetic style like Footer */}
              <motion.button
                type="submit"
                disabled={isSubmitting || !name.trim() || !message.trim()}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center gap-4 mt-8 disabled:opacity-40"
                data-cursor="pointer"
              >
                <span
                  className="text-sm tracking-[0.2em] uppercase text-[#2C3E2E]/70 group-hover:text-[#C65D3B] transition-colors"
                  style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
                >
                  {isSubmitting ? "发送中..." : "留下印记"}
                </span>
                <div className="w-12 h-12 rounded-full border border-[#2C3E2E]/20 flex items-center justify-center group-hover:border-[#C65D3B]/50 group-hover:bg-[#C65D3B]/5 transition-all">
                  {isSubmitting ? (
                    <svg
                      className="animate-spin h-4 w-4 text-[#2C3E2E]/50"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="text-[#2C3E2E]/50 group-hover:text-[#C65D3B] -rotate-45 transition-colors"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M5 12h14M12 5l7 7-7 7"
                      />
                    </svg>
                  )}
                </div>
              </motion.button>
            </form>
          </motion.div>

          {/* Right Column - Messages */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {/* Messages Header */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#2C3E2E]/10">
              <h3
                className="text-2xl text-[#2C3E2E]/80 font-light"
                style={{
                  fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                }}
              >
                旅人的声音
              </h3>
              <span className="text-xs tracking-[0.2em] uppercase text-[#2C3E2E]/30">
                {messages.length} 条
              </span>
            </div>

            {/* Messages List */}
            <div className="space-y-1 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              {isLoading ? (
                <div className="text-center py-16 text-[#2C3E2E]/30">
                  <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-sm tracking-wide"
                  >
                    加载中...
                  </motion.div>
                </div>
              ) : messages.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <p
                    className="text-xl text-[#2C3E2E]/30 italic"
                    style={{
                      fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                    }}
                  >
                    成为第一个<br />在数字自然中留言的人
                  </p>
                </motion.div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {messages.map((msg, index) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                      className="group py-6 border-b border-[#2C3E2E]/5 hover:bg-[#2C3E2E]/[0.02] transition-colors -mx-4 px-4"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-4">
                          {/* Avatar with gradient */}
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2C3E2E]/10 via-[#C65D3B]/10 to-[#2C3E2E]/5 flex items-center justify-center ring-1 ring-[#2C3E2E]/5">
                            <span
                              className="text-sm text-[#2C3E2E]/60 font-light"
                              style={{
                                fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                              }}
                            >
                              {msg.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <span
                              className="text-[#2C3E2E] font-medium block"
                              style={{
                                fontFamily: "var(--font-inter), 'Inter', sans-serif",
                              }}
                            >
                              {msg.name}
                            </span>
                            <span className="text-xs text-[#2C3E2E]/30">
                              {formatDate(msg.createdAt)}
                            </span>
                          </div>
                        </div>
                        {/* Decorative dot */}
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C65D3B]/30 mt-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p
                        className="text-[#2C3E2E]/60 leading-relaxed pl-14"
                        style={{
                          fontFamily: "var(--font-inter), 'Inter', sans-serif",
                        }}
                      >
                        {msg.message}
                      </p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative bottom line */}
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
