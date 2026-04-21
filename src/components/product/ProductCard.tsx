"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/data/types";
import { useWishlistStore } from "@/lib/store";

interface ProductCardProps {
  product: Product;
  index?: number;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { toggleItem, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link href={`/product/${product.slug}`} className="group block">
        {/* Image Container */}
        <div className="relative aspect-editorial rounded-sm overflow-hidden bg-champagne mb-3">
          {/* Product image */}
          {product.images?.[0]?.endsWith(".png") ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div
              className="w-full h-full transition-transform duration-700 group-hover:scale-105"
              style={{
                background: `
                  radial-gradient(ellipse at 50% 40%, ${product.colors[0]?.hex || "#8B1A1A"}33 0%, transparent 60%),
                  linear-gradient(170deg, #F5EFE6
                   0%, #E8D5C4 40%, ${product.colors[0]?.hex || "#8B1A1A"}15 100%)
                `,
              }}
            />
          )}

          {/* Fabric label */}
          <div className="absolute top-3 left-3 bg-warm-white/90 backdrop-blur-sm text-label text-[10px] px-2.5 py-1 rounded-sm text-charcoal">
            {product.fabric.charAt(0).toUpperCase() + product.fabric.slice(1)}
          </div>

          {/* Bestseller badge */}
          {product.bestseller && (
            <div className="absolute top-3 right-12 bg-gold text-charcoal text-label text-[10px] px-2.5 py-1 rounded-sm">
              Bestseller
            </div>
          )}

          {/* Wishlist button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleItem(product.id);
            }}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-warm-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-warm-white transition-colors"
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart
              size={14}
              className={wishlisted ? "text-red-500 fill-red-500" : "text-charcoal/50"}
            />
          </button>

          {/* Discount badge */}
          {product.originalPrice && (
            <div className="absolute bottom-3 left-3 bg-crimson text-warm-white text-[10px] font-medium px-2 py-1 rounded-sm">
              {Math.round(
                ((product.originalPrice - product.price) / product.originalPrice) * 100
              )}
              % OFF
            </div>
          )}

          {/* Gold border on hover */}
          <div className="absolute inset-0 border border-transparent group-hover:border-gold/30 rounded-sm transition-colors duration-500" />
        </div>

        {/* Product Info */}
        <div className="space-y-1.5">
          <h3 className="font-heading text-lg text-charcoal group-hover:text-gold transition-colors duration-300 line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-charcoal/50 line-clamp-1">
            {product.tagline}
          </p>

          {/* Color swatches */}
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.slice(0, 3).map((color) => (
              <div
                key={color.hex}
                className="w-3 h-3 rounded-full border border-charcoal/10"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-[10px] text-charcoal/40">
                +{product.colors.length - 3}
              </span>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-base font-medium text-charcoal">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-charcoal/40 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
