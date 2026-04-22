"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

interface CollectionCard {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  heroImage: string;
  productCount: number;
  accent: string;
}

export function CuratedCollections() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [collectionCards, setCollectionCards] = useState<CollectionCard[]>([]);

  useEffect(() => {
    fetch('/api/collections')
      .then((res) => res.json())
      .then((data) => setCollectionCards(data.collections || []))
      .catch((err) => console.error("Failed to fetch collections", err));
  }, []);

  return (
    <section id="collections" ref={ref} className="section-padding section-spacing bg-champagne">
      {/* Section Header */}
      <div className="text-center mb-14 lg:mb-20">
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-label text-gold text-xs tracking-[0.3em] block mb-4"
        >
          Collections
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-display text-charcoal text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
        >
          Curated with{" "}
          <span className="text-editorial text-gold">Devotion</span>
        </motion.h2>
      </div>

      {/* Collection Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {collectionCards.map((card, i) => (
          <motion.div
            key={card.slug}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.2 + i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link href={`/collections/${card.slug}`} className="group block">
              <div className="relative aspect-editorial rounded-sm overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                  <Image
                    src={card.heroImage}
                    alt={card.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  {/* Overlay for text legibility */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-500" />
                </div>

                {/* Decorative weave pattern overlay */}
                <div
                  className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      45deg,
                      transparent,
                      transparent 10px,
                      rgba(201,169,110,0.3) 10px,
                      rgba(201,169,110,0.3) 11px
                    )`,
                  }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  {/* Gold accent line */}
                  <motion.div
                    className="w-8 h-px bg-gold mb-4 origin-left"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  />

                  <span className="text-label text-gold/60 text-[10px] tracking-[0.25em] mb-2">
                    {card.productCount} Pieces
                  </span>
                  <h3 className="font-heading text-2xl lg:text-3xl text-warm-white mb-1 group-hover:text-gold transition-colors duration-300">
                    {card.name}
                  </h3>
                  <p className="text-sm text-warm-white/50 group-hover:text-warm-white/70 transition-colors duration-300">
                    {card.subtitle}
                  </p>

                  {/* Hover arrow */}
                  <div className="mt-4 flex items-center gap-2 text-gold/0 group-hover:text-gold transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span className="text-label text-xs">Explore</span>
                    <span>→</span>
                  </div>
                </div>

                {/* Corner ornament on hover */}
                <div className="absolute top-4 right-4 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <svg viewBox="0 0 32 32" className="text-gold/40">
                    <path
                      d="M32,0 L32,10 C32,5 27,0 22,0 Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.5"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
