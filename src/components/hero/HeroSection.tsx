"use client";

import { useRef, useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Animation variants
  const textRevealContainer: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.6 },
    },
  };

  const wordReveal: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
      id="hero"
    >
      {/* === LAYER 1: Background Gradient === */}
      <div className="absolute inset-0 hero-gradient" />

      {/* === LAYER 2: Silk Drape Image === */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 w-full h-full opacity-80">
          <Image
            src="/images/hero/silk-drape.png"
            alt="Draped Silk"
            fill
            className="object-cover object-left"
            priority
          />
          {/* Silk sheen highlight overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, transparent 20%, rgba(255,255,255,0.06) 40%, transparent 60%, rgba(255,255,255,0.04) 80%)",
            }}
          />
        </div>
      </div>

      {/* === LAYER 3: Foreground Person Image === */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <Image
          src="/images/hero/person.png"
          alt="Couple"
          fill
          className="object-contain object-center lg:object-right-bottom lg:translate-x-12"
          priority
        />
      </div>

      {/* === LAYER 4: Corner Ornaments === */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {/* Top-left */}
        <motion.div
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 1.4, ease: "easeOut" }}
          className="absolute top-6 left-6 w-20 h-20 sm:w-28 sm:h-28 lg:w-36 lg:h-36"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full text-gold/25">
            <path d="M0,0 L40,0 C20,0 10,10 10,20 L10,20 C10,10 0,20 0,40 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="8" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <path d="M3,8 C5,5 11,5 13,8 C11,11 5,11 3,8" fill="none" stroke="currentColor" strokeWidth="0.3" />
          </svg>
        </motion.div>

        {/* Top-right */}
        <motion.div
          initial={{ opacity: 0, rotate: 90 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 1.4, ease: "easeOut" }}
          className="absolute top-6 right-6 w-20 h-20 sm:w-28 sm:h-28 lg:w-36 lg:h-36 -scale-x-100"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full text-gold/25">
            <path d="M0,0 L40,0 C20,0 10,10 10,20 L10,20 C10,10 0,20 0,40 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="8" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </motion.div>

        {/* Bottom-left */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="absolute bottom-6 left-6 w-20 h-20 sm:w-28 sm:h-28 lg:w-36 lg:h-36 -scale-y-100"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full text-gold/25">
            <path d="M0,0 L40,0 C20,0 10,10 10,20 L10,20 C10,10 0,20 0,40 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </motion.div>

        {/* Bottom-right */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="absolute bottom-6 right-6 w-20 h-20 sm:w-28 sm:h-28 lg:w-36 lg:h-36 scale-x-[-1] scale-y-[-1]"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full text-gold/25">
            <path d="M0,0 L40,0 C20,0 10,10 10,20 L10,20 C10,10 0,20 0,40 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </motion.div>
      </div>

      {/* === LAYER 5: Content === */}
      <div className="relative z-30 h-full flex flex-col justify-center section-padding">
        <div className="max-w-3xl">
          {/* Decorative label */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="overflow-hidden mb-6"
          >
            <span className="text-label text-gold tracking-[0.3em] text-xs">
              ✦ Premium Handcrafted Sarees ✦
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h2
            variants={textRevealContainer}
            initial="hidden"
            animate="visible"
            className="text-display text-warm-white"
          >
            {"The Art of".split(" ").map((word, i) => (
              <motion.span
                key={i}
                variants={wordReveal}
                className="inline-block mr-[0.3em] text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
              >
                {word}
              </motion.span>
            ))}
            <br />
            {"Indian Silk".split(" ").map((word, i) => (
              <motion.span
                key={`b-${i}`}
                variants={wordReveal}
                className="inline-block mr-[0.3em] text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-gold-gradient"
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>

          {/* Gold divider line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-24 h-px bg-gradient-to-r from-gold to-gold/0 mt-6 mb-6 origin-left"
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="text-editorial text-warm-white/60 text-lg sm:text-xl lg:text-2xl max-w-md mb-10"
          >
            Where Silk Meets Soul
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/shop"
              className="group relative inline-flex items-center gap-2 bg-gold hover:bg-gold-bright text-charcoal text-label px-8 py-4 rounded-sm transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">Explore Collection</span>
              <motion.span
                className="relative z-10"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                →
              </motion.span>
              <div className="absolute inset-0 bg-gold-bright scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 border border-warm-white/30 text-warm-white hover:border-gold hover:text-gold text-label px-8 py-4 rounded-sm transition-all duration-300"
            >
              Our Heritage
            </Link>
          </motion.div>
        </div>



        {/* Mobile: Scroll indicator */}
        {isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-warm-white/30 text-xs tracking-[0.2em] uppercase">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <svg width="16" height="24" viewBox="0 0 16 24" fill="none" className="text-gold/40">
                <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1" />
                <circle cx="8" cy="8" r="2" fill="currentColor" />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* === LAYER 6: Bottom gradient fade to ivory === */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ivory to-transparent z-20 pointer-events-none" />
    </section>
  );
}
