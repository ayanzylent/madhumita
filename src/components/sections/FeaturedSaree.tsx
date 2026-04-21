"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function FeaturedSaree() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-charcoal text-warm-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        {/* Left — Image area with parallax */}
        <div className="relative h-[50vh] lg:h-auto overflow-hidden">
          <motion.div
            className="absolute inset-0"
            style={{ y: imageY }}
          >
            {/* Gradient simulating a rich saree display */}
            <div
              className="w-full h-[120%] -mt-[10%]"
              style={{
                background: `
                  radial-gradient(ellipse at 40% 50%, rgba(139, 26, 26, 0.9) 0%, transparent 60%),
                  radial-gradient(ellipse at 70% 30%, rgba(201, 169, 110, 0.15) 0%, transparent 40%),
                  linear-gradient(170deg, #2A0A0B 0%, #5C1A1B 40%, #8B1A1A 60%, #4A0E0E 100%)
                `,
              }}
            />

            {/* Silk thread texture lines */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(
                    60deg,
                    transparent,
                    transparent 20px,
                    rgba(201, 169, 110, 0.2) 20px,
                    rgba(201, 169, 110, 0.2) 21px
                  )
                `,
              }}
            />
          </motion.div>

          {/* Floating "Best Seller" badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="absolute top-8 left-8 bg-gold text-charcoal text-label text-xs px-4 py-2 rounded-sm"
          >
            ✦ Bestseller
          </motion.div>
        </div>

        {/* Right — Content */}
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16 xl:p-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-label text-gold text-xs tracking-[0.3em] mb-6"
          >
            Featured Piece
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl mb-4"
          >
            Royal Zari
            <br />
            <span className="text-gold-gradient">Banarasi</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-warm-white/50 leading-relaxed mb-8 max-w-md text-sm sm:text-base"
          >
            A resplendent Banarasi silk saree adorned with intricate gold zari
            work. The pallu features a magnificent peacock motif — each thread
            hand-woven with meticulous precision over 25–30 days.
          </motion.p>

          {/* Details Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="grid grid-cols-2 gap-4 mb-10"
          >
            {[
              { label: "Fabric", value: "Pure Silk" },
              { label: "Origin", value: "Varanasi" },
              { label: "Weave Time", value: "25–30 Days" },
              { label: "Weight", value: "650g" },
            ].map((detail) => (
              <div key={detail.label} className="border-l border-gold/20 pl-4">
                <span className="text-label text-warm-white/30 text-[10px]">
                  {detail.label}
                </span>
                <p className="text-warm-white text-sm mt-1 font-medium">
                  {detail.value}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Price + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-6"
          >
            <div>
              <span className="text-warm-white/40 line-through text-sm">
                ₹55,000
              </span>
              <span className="text-2xl font-heading text-gold ml-3">
                ₹48,500
              </span>
            </div>

            <a
              href="/product/royal-zari-banarasi"
              className="group relative inline-flex items-center gap-2 bg-gold hover:bg-gold-bright text-charcoal text-label px-6 py-3 rounded-sm transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">View Details</span>
              <span className="relative z-10 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
