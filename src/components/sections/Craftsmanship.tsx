"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const craftDetails = [
  {
    number: "01",
    title: "Hand-Selected Silk",
    description:
      "Our master weavers source only the finest mulberry silk threads — each strand tested for strength, sheen, and texture before the first thread is set on the loom.",
  },
  {
    number: "02",
    title: "Ancient Loom Techniques",
    description:
      "Using traditional pit looms and jacquard handlooms, our artisans employ weaving techniques that date back to the Mughal era — passed down through generations.",
  },
  {
    number: "03",
    title: "15 to 45 Days of Love",
    description:
      "Each saree takes between 15 to 45 days to complete. There are no shortcuts in luxury — every motif, every zari thread is placed with deliberate intention.",
  },
];

export function Craftsmanship() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding section-spacing bg-ivory relative overflow-hidden">
      {/* Background decorative element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-br from-gold/5 to-transparent blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-14 lg:mb-20 relative z-10">
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-label text-gold text-xs tracking-[0.3em] block mb-4"
        >
          The Process
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-display text-charcoal text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
        >
          Crafted by{" "}
          <span className="text-editorial text-gold">Hand</span>
        </motion.h2>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start relative z-10">
        {/* Left — Visual */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <div className="aspect-portrait rounded-sm overflow-hidden relative">
            {/* Artisan weaving visual */}
            <div
              className="w-full h-full"
              style={{
                background: `
                  radial-gradient(ellipse at 50% 40%, rgba(201, 169, 110, 0.2) 0%, transparent 50%),
                  linear-gradient(170deg, #F5EFE6 0%, #E8D5C4 30%, #D4C5A0 60%, #C9A96E 100%)
                `,
              }}
            />

            {/* Weave pattern overlay */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(26,26,26,0.05) 4px, rgba(26,26,26,0.05) 5px),
                  repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(26,26,26,0.05) 4px, rgba(26,26,26,0.05) 5px)
                `,
              }}
            />

            {/* Text overlay on the visual */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-charcoal/80 to-transparent">
              <p className="text-editorial text-warm-white text-lg">
                &ldquo;The loom is my temple. Each thread is a prayer.&rdquo;
              </p>
              <span className="text-label text-gold/60 text-xs mt-2 block">
                — Master Weaver, Varanasi
              </span>
            </div>
          </div>

          {/* Floating stats card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="absolute -bottom-6 -right-4 lg:-right-8 bg-warm-white shadow-lg p-6 rounded-sm border border-gold/10"
          >
            <div className="text-center">
              <span className="font-heading text-3xl text-gold">200+</span>
              <p className="text-label text-charcoal/50 text-[10px] mt-1">
                Artisan Families
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right — Process Steps */}
        <div className="space-y-10 lg:pt-8">
          {craftDetails.map((detail, i) => (
            <motion.div
              key={detail.number}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.4 + i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex gap-6 group"
            >
              <div className="flex-shrink-0">
                <span className="font-heading text-3xl text-gold/30 group-hover:text-gold transition-colors duration-300">
                  {detail.number}
                </span>
              </div>
              <div className="border-l border-gold/10 pl-6 group-hover:border-gold/30 transition-colors duration-300">
                <h3 className="font-heading text-xl sm:text-2xl text-charcoal mb-2">
                  {detail.title}
                </h3>
                <p className="text-charcoal/50 text-sm leading-relaxed">
                  {detail.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
