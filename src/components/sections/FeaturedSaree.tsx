"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface FeaturedSareeData {
  badge: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  details: { label: string; value: string }[];
  originalPrice: string;
  discountedPrice: string;
  slug: string;
  image: string;
}

export function FeaturedSaree() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [data, setData] = useState<FeaturedSareeData | null>(null);

  useEffect(() => {
    async function fetchFeaturedSaree() {
      try {
        const response = await fetch("/api/featured-saree");
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching featured saree:", error);
      }
    }
    fetchFeaturedSaree();
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  if (!data) {
    return (
      <section ref={ref} className="relative overflow-hidden bg-charcoal text-warm-white min-h-[80vh] flex items-center justify-center">
        <div className="animate-pulse text-gold/60 text-label tracking-widest">LOADING FEATURED PIECE...</div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-charcoal text-warm-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        {/* Left — Image area with parallax */}
        <div className="relative h-[50vh] lg:h-auto overflow-hidden bg-charcoal-light">
          <motion.div
            className="absolute inset-0"
            style={{ y: imageY }}
          >
            {data.image && (
              <Image
                src={data.image}
                alt={data.title}
                fill
                className="object-cover"
                priority
              />
            )}
            {/* Dark gradient overlay for text readability if needed */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent lg:hidden" />
          </motion.div>

          {/* Floating "Best Seller" badge */}
          {data.badge && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute top-8 left-8 bg-gold text-charcoal text-label text-xs px-4 py-2 rounded-sm z-10"
            >
              {data.badge}
            </motion.div>
          )}
        </div>

        {/* Right — Content */}
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16 xl:p-20 z-10 relative">
          {data.category && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-label text-gold text-xs tracking-[0.3em] mb-6"
            >
              {data.category}
            </motion.span>
          )}

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl mb-4"
          >
            {data.title}
            <br />
            <span className="text-gold-gradient">{data.subtitle}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-warm-white/50 leading-relaxed mb-8 max-w-md text-sm sm:text-base"
          >
            {data.description}
          </motion.p>

          {/* Details Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="grid grid-cols-2 gap-4 mb-10"
          >
            {data.details?.map((detail) => (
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
                {data.originalPrice}
              </span>
              <span className="text-2xl font-heading text-gold ml-3">
                {data.discountedPrice}
              </span>
            </div>

            <a
              href={`/product/${data.slug}`}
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
