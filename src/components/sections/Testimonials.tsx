"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () =>
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  return (
    <section
      ref={ref}
      className="section-padding section-spacing bg-champagne relative overflow-hidden"
    >
      {/* Decorative blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-gold/5 to-transparent blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-12 lg:mb-16 relative z-10">
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-label text-gold text-xs tracking-[0.3em] block mb-4"
        >
          Testimonials
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-display text-charcoal text-3xl sm:text-4xl md:text-5xl"
        >
          Loved by{" "}
          <span className="text-editorial text-gold">Connoisseurs</span>
        </motion.h2>
      </div>

      {/* Testimonial Carousel */}
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: testimonials[activeIndex].rating }).map(
              (_, i) => (
                <Star
                  key={i}
                  size={16}
                  className="text-gold fill-gold"
                />
              )
            )}
          </div>

          {/* Quote */}
          <blockquote className="font-heading text-xl sm:text-2xl lg:text-3xl text-charcoal leading-relaxed mb-8 px-4">
            &ldquo;{testimonials[activeIndex].text}&rdquo;
          </blockquote>

          {/* Customer info */}
          <div className="flex flex-col items-center gap-1">
            {/* Avatar placeholder */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold/30 to-champagne flex items-center justify-center mb-2 border border-gold/20">
              <span className="font-heading text-gold text-lg">
                {testimonials[activeIndex].name.charAt(0)}
              </span>
            </div>
            <span className="text-charcoal font-medium text-sm">
              {testimonials[activeIndex].name}
            </span>
            <span className="text-charcoal/40 text-xs">
              {testimonials[activeIndex].location}
            </span>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-6 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold/10 hover:border-gold/40 transition-all duration-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} className="text-charcoal/60" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "bg-gold w-6"
                    : "bg-charcoal/15 hover:bg-charcoal/30"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold/10 hover:border-gold/40 transition-all duration-300"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} className="text-charcoal/60" />
          </button>
        </div>
      </div>
    </section>
  );
}
