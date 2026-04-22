"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  // --- Animation Variants (lightweight — no blur filters) ---
  const staggerContainer: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  const wordReveal: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const lineExpand: Variants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: { duration: 1.2, delay: 1, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      className="relative h-screen w-full overflow-hidden bg-charcoal"
      id="hero"
    >
      {/* ═══════════════════════════════════════════
          LAYER 1: Hero Image — Full Bleed
          Desktop: positioned right to show subject on wide screens
          Mobile: positioned top to show full figure
          ═══════════════════════════════════════════ */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-mobile.png"
          alt="Bengali woman in luxurious Benarasi silk saree — Madhumita premium collection"
          fill
          className="object-cover object-top lg:hidden"
          priority
          sizes="100vw"
          quality={85}
        />
        <Image
          src="/images/hero/hero-desktop.png"
          alt="Bengali woman in luxurious Benarasi silk saree — Madhumita premium collection"
          fill
          className="hidden lg:block object-cover lg:object-[65%_center] 2xl:object-[60%_20%]"
          priority
          sizes="100vw"
          quality={85}
        />
      </div>

      {/* ═══════════════════════════════════════════
          LAYER 2: Gradient Overlays (CSS only — no JS)
          Mobile: bottom-to-top darken
          Desktop: left-to-right darken for text zone
          ═══════════════════════════════════════════ */}
      {/* Mobile gradient */}
      <div
        className="absolute inset-0 z-[2] lg:hidden"
        style={{
          background:
            "linear-gradient(to top, rgba(26,26,26,0.92) 0%, rgba(26,26,26,0.65) 40%, rgba(26,26,26,0.2) 70%, rgba(26,26,26,0.1) 100%)",
        }}
      />
      {/* Desktop gradient */}
      <div
        className="absolute inset-0 z-[2] hidden lg:block"
        style={{
          background:
            "linear-gradient(to right, rgba(26,26,26,0.88) 0%, rgba(26,26,26,0.7) 30%, rgba(26,26,26,0.3) 55%, rgba(26,26,26,0.05) 75%, transparent 100%)",
        }}
      />

      {/* Bottom vignette — clean edge */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 z-[3]"
        style={{
          background:
            "linear-gradient(to top, rgba(26,26,26,0.5) 0%, transparent 100%)",
        }}
      />

      {/* Top vignette — navbar breathing room */}
      <div
        className="absolute top-0 left-0 right-0 h-28 z-[3]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(26,26,26,0.45) 0%, transparent 100%)",
        }}
      />

      {/* ═══════════════════════════════════════════
          LAYER 3: Content — Left-aligned Editorial
          ═══════════════════════════════════════════ */}
      <div className="relative z-[10] h-full flex flex-col justify-end lg:justify-center pb-40 lg:pb-0 section-padding">
        <div className="max-w-2xl xl:max-w-3xl">

          {/* — Main Heading — */}
          <motion.h1
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-display text-warm-white leading-[1.05]"
          >
            {"The Art of".split(" ").map((word, i) => (
              <motion.span
                key={i}
                variants={wordReveal}
                className="inline-block mr-[0.3em] text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem]"
                style={{ textShadow: "0 2px 30px rgba(0,0,0,0.25)" }}
              >
                {word}
              </motion.span>
            ))}
            <br />
            {"Bengali Silk".split(" ").map((word, i) => (
              <motion.span
                key={`silk-${i}`}
                variants={wordReveal}
                className="inline-block mr-[0.3em] text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] text-gold-gradient"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          {/* — Ornamental Divider — */}
          <motion.div
            variants={lineExpand}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-3 mt-5 mb-5 origin-left"
          >
            <div className="w-14 h-px bg-gradient-to-r from-gold/70 to-gold/30" />
            <svg width="16" height="16" viewBox="0 0 16 16" className="text-gold/30">
              <path d="M8,1 Q12,5 8,8 Q4,5 8,1" fill="none" stroke="currentColor" strokeWidth="0.6" />
              <path d="M8,8 Q12,11 8,15 Q4,11 8,8" fill="none" stroke="currentColor" strokeWidth="0.6" />
              <circle cx="8" cy="8" r="1" fill="currentColor" />
            </svg>
            <div className="w-6 h-px bg-gradient-to-r from-gold/30 to-transparent" />
          </motion.div>

          {/* — Subtitle — Bilingual — */}
          <motion.div
            variants={fadeUp}
            custom={1.2}
            initial="hidden"
            animate="visible"
            className="mb-8 lg:mb-10"
          >
            <p
              className="text-editorial text-warm-white/55 text-lg sm:text-xl lg:text-2xl max-w-sm"
              style={{ textShadow: "0 1px 15px rgba(0,0,0,0.35)" }}
            >
              Where Silk Meets Soul
            </p>
            <p className="text-warm-white/20 text-sm mt-1.5 font-heading italic tracking-wide">
              যেখানে রেশম মেশে প্রাণে
            </p>
          </motion.div>

          {/* — CTA Buttons — */}
          <motion.div
            variants={fadeUp}
            custom={1.4}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/shop"
              className="group relative inline-flex items-center gap-2.5 bg-gold hover:bg-gold-bright text-charcoal text-label px-8 py-4 rounded-sm transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 font-medium">
                Explore Collection
              </span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
              <div className="absolute inset-0 bg-gold-bright scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
            </Link>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 border border-warm-white/15 text-warm-white/70 hover:border-gold/50 hover:text-gold text-label px-8 py-4 rounded-sm transition-all duration-500"
            >
              Our Heritage
            </Link>
          </motion.div>

          {/* — Trust Badges — */}
          <motion.div
            variants={fadeUp}
            custom={1.8}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-5 sm:gap-6 mt-8 lg:mt-10"
          >
            {[
              { label: "Handwoven", icon: "◈" },
              { label: "Pure Silk", icon: "◇" },
              { label: "Heritage Craft", icon: "✦" },
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-1.5 text-warm-white/20">
                <span className="text-gold/30 text-[10px]">{badge.icon}</span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.15em] uppercase font-sans">
                  {badge.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          LAYER 4: Bengali Side Accent (desktop only)
          ═══════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 z-[11]"
      >
        <div className="writing-vertical text-gold/10 text-xl font-heading tracking-[0.5em] select-none">
          মধুমিতা
        </div>
        <div className="w-px h-12 bg-gradient-to-b from-gold/15 to-transparent" />
        <div className="writing-vertical text-warm-white/8 text-[9px] tracking-[0.3em] font-sans uppercase select-none">
          Est. 1947
        </div>
      </motion.div>

      {/* ═══════════════════════════════════════════
          LAYER 5: Mobile Scroll Indicator (CSS animation)
          ═══════════════════════════════════════════ */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[12] lg:hidden animate-fade-in-late">
        <span className="text-warm-white/25 text-[9px] tracking-[0.2em] uppercase">
          Scroll
        </span>
        <div className="animate-bounce-gentle">
          <svg width="14" height="20" viewBox="0 0 14 20" fill="none" className="text-gold/30">
            <rect x="1" y="1" width="12" height="18" rx="6" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="7" cy="6" r="1.5" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  );
}
