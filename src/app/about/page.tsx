"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const values = [
  {
    icon: "🪡",
    title: "Handcrafted Heritage",
    text: "Every saree is hand-woven on traditional looms by master artisans whose families have practiced this craft for generations.",
  },
  {
    icon: "🌿",
    title: "Sustainable Luxury",
    text: "We support sustainable weaving practices, using natural dyes and eco-friendly processes wherever possible.",
  },
  {
    icon: "✨",
    title: "Uncompromising Quality",
    text: "Each saree undergoes rigorous quality checks. We accept only the finest — because you deserve nothing less.",
  },
  {
    icon: "🤝",
    title: "Artisan Partnerships",
    text: "We work directly with 200+ artisan families across India, ensuring fair wages and preserving dying art forms.",
  },
];

const timeline = [
  { year: "2018", title: "The Beginning", text: "Madhumita was founded with a single goal: bring authentic, handcrafted Indian sarees to discerning women worldwide." },
  { year: "2019", title: "Artisan Network", text: "We established direct partnerships with weaver communities in Varanasi, Kanchipuram, and Chanderi." },
  { year: "2021", title: "Digital Atelier", text: "Launched our online platform, making it possible for women everywhere to experience the touch of handwoven silk." },
  { year: "2024", title: "200+ Families", text: "Today, we support over 200 artisan families and have served thousands of happy customers across India." },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const valuesRef = useRef<HTMLDivElement>(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: "-80px" });
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineInView = useInView(timelineRef, { once: true, margin: "-80px" });

  return (
    <div className="min-h-screen bg-ivory">
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative h-[70vh] flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 hero-gradient" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(201,169,110,0.2) 20px, rgba(201,169,110,0.2) 21px)
            `,
          }}
        />
        <div className="absolute top-6 left-6 w-20 h-20 border-t border-l border-gold/20" />
        <div className="absolute top-6 right-6 w-20 h-20 border-t border-r border-gold/20" />
        <div className="absolute bottom-6 left-6 w-20 h-20 border-b border-l border-gold/20" />
        <div className="absolute bottom-6 right-6 w-20 h-20 border-b border-r border-gold/20" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center section-padding"
        >
          <span className="text-label text-gold text-xs tracking-[0.3em] block mb-4">
            Our Story
          </span>
          <h1 className="text-display text-warm-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6">
            Woven with
            <br />
            <span className="text-gold-gradient">Purpose</span>
          </h1>
          <p className="text-editorial text-warm-white/50 text-lg max-w-md mx-auto">
            Preserving India&apos;s finest weaving traditions, one saree at a time
          </p>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="section-padding section-spacing">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-8">
            A Love Letter to <span className="text-editorial text-gold">Indian Craftsmanship</span>
          </h2>
          <p className="text-charcoal/60 leading-relaxed mb-6">
            Madhumita was born from a deep reverence for the art of handloom weaving — an art
            that has adorned Indian women for centuries. In a world of fast fashion and mass
            production, we chose to take the road less traveled: partnering directly with master
            artisans in Varanasi, Kanchipuram, and Chanderi to bring their extraordinary
            creations to you.
          </p>
          <p className="text-charcoal/60 leading-relaxed">
            Every saree in our collection is a labour of love — from the selection of the finest
            mulberry silk threads to the intricate hand-woven patterns that take weeks to
            complete. When you wear a Madhumita saree, you don&apos;t just wear a garment — you
            carry forward a legacy.
          </p>
        </div>
      </section>

      {/* Values */}
      <section ref={valuesRef} className="section-padding section-spacing bg-champagne">
        <div className="text-center mb-14">
          <span className="text-label text-gold text-xs tracking-[0.3em] block mb-4">
            What We Stand For
          </span>
          <h2 className="text-display text-charcoal text-3xl sm:text-4xl">
            Our <span className="text-editorial text-gold">Values</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              animate={valuesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6"
            >
              <span className="text-4xl mb-4 block">{value.icon}</span>
              <h3 className="font-heading text-xl text-charcoal mb-3">
                {value.title}
              </h3>
              <p className="text-sm text-charcoal/50 leading-relaxed">
                {value.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section ref={timelineRef} className="section-padding section-spacing">
        <div className="text-center mb-14">
          <span className="text-label text-gold text-xs tracking-[0.3em] block mb-4">
            Our Journey
          </span>
          <h2 className="text-display text-charcoal text-3xl sm:text-4xl">
            Through the <span className="text-editorial text-gold">Years</span>
          </h2>
        </div>

        <div className="max-w-2xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gold/20" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                </div>
                <div>
                  <span className="text-label text-gold text-xs">{item.year}</span>
                  <h3 className="font-heading text-xl text-charcoal mt-1 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-charcoal/50 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 text-center section-padding">
          <h2 className="text-display text-warm-white text-3xl sm:text-4xl mb-6">
            Ready to Discover Your
            <br />
            <span className="text-gold-gradient">Perfect Saree?</span>
          </h2>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-bright text-charcoal text-label px-10 py-5 rounded-sm transition-all duration-300"
          >
            Explore the Collection →
          </Link>
        </div>
      </section>
    </div>
  );
}
