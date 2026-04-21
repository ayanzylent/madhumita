"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function BrandStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const words = "Each saree is handwoven by master artisans, carrying forward a legacy that spans centuries. We don't just sell silk — we curate heirlooms.".split(" ");

  return (
    <section
      ref={ref}
      className="section-padding section-spacing bg-ivory relative overflow-hidden"
    >
      {/* Decorative ornamental line */}
      <div className="ornamental-line text-gold/40 mb-12 max-w-xs mx-auto">
        <span className="text-gold/60 text-lg">✦</span>
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading text-charcoal leading-snug">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>
      </div>

      <div className="ornamental-line text-gold/40 mt-12 max-w-xs mx-auto">
        <span className="text-gold/60 text-lg">✦</span>
      </div>
    </section>
  );
}
