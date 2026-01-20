"use client";

import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import NoiseOverlay from "@/components/NoiseOverlay";

// Dynamic imports for client components with loading states
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});

const HeroSection = dynamic(() => import("@/components/HeroSection"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center">
      <div className="animate-pulse text-[#2C3E2E]/30 text-xl">Loading...</div>
    </div>
  ),
});

const ManifestoSection = dynamic(() => import("@/components/ManifestoSection"), {
  ssr: false,
});

const GallerySection = dynamic(() => import("@/components/GallerySection"), {
  ssr: false,
});

const GuestbookSection = dynamic(() => import("@/components/GuestbookSection"), {
  ssr: false,
});

const FooterSection = dynamic(() => import("@/components/FooterSection"), {
  ssr: false,
});

export default function Home() {
  return (
    <SmoothScroll>
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Noise Overlay for texture */}
      <NoiseOverlay />
      
      {/* Main Content */}
      <main className="relative w-full overflow-x-hidden">
        {/* Hero Section - Full viewport with WebGL fluid */}
        <HeroSection />
        
        {/* Manifesto Section - Typography focus with scroll-triggered color */}
        <ManifestoSection />
        
        {/* Gallery Section - Horizontal scroll */}
        <GallerySection />
        
        {/* Guestbook Section - Database demo with messages */}
        <GuestbookSection />
        
        {/* Footer Section - Large CTA with magnetic button */}
        <FooterSection />
      </main>
    </SmoothScroll>
  );
}
