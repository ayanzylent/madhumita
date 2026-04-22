"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

export function CTABanner() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-24 lg:py-32 bg-ivory"
    >
      {/* Craftsmanship Background decorative element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-br from-gold/5 to-transparent blur-3xl pointer-events-none" />

      {/* Decorative pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 30px,
              #C9A96E 30px,
              #C9A96E 31px
            )
          `,
        }}
      />

      {/* Corner ornaments */}
      <div className="absolute top-6 left-6 w-16 h-16 border-t border-l border-gold/30" />
      <div className="absolute top-6 right-6 w-16 h-16 border-t border-r border-gold/30" />
      <div className="absolute bottom-6 left-6 w-16 h-16 border-b border-l border-gold/30" />
      <div className="absolute bottom-6 right-6 w-16 h-16 border-b border-r border-gold/30" />

      <div className="relative z-10 section-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-label text-gold text-xs tracking-[0.3em] block mb-6 font-semibold">
            Begin Your Journey
          </span>

          <h2 className="text-display text-charcoal text-3xl sm:text-4xl md:text-5xl lg:text-6xl max-w-3xl mx-auto mb-6">
            Find the Saree That
            <br />
            <span className="text-gold-gradient">Speaks to You</span>
          </h2>

          <p className="text-editorial text-charcoal/70 text-lg mb-10 max-w-md mx-auto">
            Every woman deserves a saree that tells her story
          </p>

          <Link
            href="/shop"
            className="group relative inline-flex items-center gap-3 bg-charcoal hover:bg-charcoal-light text-warm-white text-label px-10 py-5 rounded-sm transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Shop the Collection</span>
            <motion.span
              className="relative z-10"
              animate={{ x: [0, 4, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
