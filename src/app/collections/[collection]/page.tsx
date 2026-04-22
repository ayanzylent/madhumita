"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/lib/data/types";
import { collections as allCollections } from "@/lib/data/collections";
import { use } from "react";
import Image from "next/image";

export default function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection: slug } = use(params);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const collection = allCollections.find((c) => c.slug === slug);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch(`/api/products?collection=${slug}`);
        const data = await res.json();
        setProducts(data.products);
      } catch {
        console.error("Failed to fetch collection products");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [slug]);

  if (!collection) {
    return (
      <div className="min-h-screen bg-ivory pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-3xl text-charcoal mb-4">
            Collection Not Found
          </h1>
          <a href="/shop" className="text-gold hover:underline text-sm">
            Browse all sarees →
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory">
      {/* Collection Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        {collection.heroImage ? (
          <div className="absolute inset-0">
            <Image
              src={collection.heroImage}
              alt={collection.name}
              fill
              className="object-cover"
              priority
            />
            <div
              className="absolute inset-0"
              style={{
                background: `
                  linear-gradient(to bottom, rgba(26,26,26,0.5) 0%, rgba(26,26,26,0.8) 100%),
                  radial-gradient(ellipse at 50% 50%, ${collection.accent}33 0%, transparent 70%)
                `,
              }}
            />
          </div>
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at 50% 50%, ${collection.accent}44 0%, transparent 50%),
                linear-gradient(170deg, #1A1A1A 0%, #2A0A0B 30%, ${collection.accent}33 60%, #1A1A1A 100%)
              `,
            }}
          />
        )}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(201,169,110,0.15) 20px, rgba(201,169,110,0.15) 21px)`,
          }}
        />

        {/* Corner ornaments */}
        <div className="absolute top-6 left-6 w-16 h-16 border-t border-l border-gold/20" />
        <div className="absolute top-6 right-6 w-16 h-16 border-t border-r border-gold/20" />
        <div className="absolute bottom-6 left-6 w-16 h-16 border-b border-l border-gold/20" />
        <div className="absolute bottom-6 right-6 w-16 h-16 border-b border-r border-gold/20" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center section-padding"
        >
          <span className="text-label text-gold text-xs tracking-[0.3em] block mb-4">
            {collection.subtitle}
          </span>
          <h1 className="text-display text-warm-white text-4xl sm:text-5xl md:text-6xl mb-6">
            {collection.name.replace("The ", "").replace(" Collection", "")}
            <br />
            <span className="text-gold-gradient">Collection</span>
          </h1>
          <p className="text-warm-white/50 text-sm max-w-lg mx-auto leading-relaxed">
            {collection.description}
          </p>
        </motion.div>
      </section>

      {/* Products */}
      <section className="section-padding section-spacing">
        <div className="text-center mb-12">
          <span className="text-label text-gold text-xs tracking-[0.3em]">
            {products.length} Pieces
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <div className="aspect-editorial rounded-sm shimmer-loading" />
                <div className="h-4 w-3/4 rounded shimmer-loading" />
                <div className="h-3 w-1/2 rounded shimmer-loading" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
