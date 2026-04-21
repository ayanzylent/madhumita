"use client";

import { useState, useEffect, use } from "react";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, ChevronLeft, Truck, Shield, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCard } from "@/components/product/ProductCard";
import { useCartStore, useWishlistStore } from "@/lib/store";
import type { Product } from "@/lib/data/types";

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const { addItem, openCart } = useCartStore();
  const { toggleItem, isWishlisted } = useWishlistStore();

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${slug}`);
        const data = await res.json();
        if (data.product) {
          setProduct(data.product);
          setRelated(data.related || []);
        }
      } catch {
        console.error("Failed to fetch product");
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory pt-24">
        <div className="section-padding py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="aspect-editorial shimmer-loading rounded-sm" />
            <div className="space-y-6">
              <div className="h-6 w-32 shimmer-loading rounded" />
              <div className="h-10 w-3/4 shimmer-loading rounded" />
              <div className="h-4 w-1/2 shimmer-loading rounded" />
              <div className="h-8 w-40 shimmer-loading rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-ivory pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-3xl text-charcoal mb-4">
            Saree Not Found
          </h1>
          <p className="text-charcoal/50 mb-8">
            The saree you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button asChild className="bg-charcoal text-warm-white">
            <Link href="/shop">Browse Collection</Link>
          </Button>
        </div>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addItem(product, product.colors[selectedColorIndex]);
    openCart();
  };

  return (
    <div className="min-h-screen bg-ivory pt-24">
      {/* Breadcrumb */}
      <div className="section-padding pt-6 pb-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm text-charcoal/50 hover:text-gold transition-colors"
        >
          <ChevronLeft size={14} />
          <span>Back to Shop</span>
        </Link>
      </div>

      <div className="section-padding pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left — Image Gallery */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-editorial rounded-sm overflow-hidden bg-champagne sticky top-28"
            >
              {/* Main product image */}
              {product.images?.[0]?.endsWith(".png") ? (
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div
                  className="w-full h-full"
                  style={{
                    background: `
                      radial-gradient(ellipse at 50% 40%, ${product.colors[selectedColorIndex]?.hex || "#8B1A1A"}44 0%, transparent 50%),
                      radial-gradient(ellipse at 30% 70%, ${product.colors[selectedColorIndex]?.hex || "#8B1A1A"}22 0%, transparent 40%),
                      linear-gradient(170deg, #F5EFE6 0%, #E8D5C4 40%, ${product.colors[selectedColorIndex]?.hex || "#8B1A1A"}15 100%)
                    `,
                  }}
                />
              )}

              {/* Fabric texture overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `
                    repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(26,26,26,0.03) 3px, rgba(26,26,26,0.03) 4px),
                    repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(26,26,26,0.03) 3px, rgba(26,26,26,0.03) 4px)
                  `,
                }}
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.bestseller && (
                  <Badge className="bg-gold text-charcoal text-[10px] rounded-sm">
                    ✦ Bestseller
                  </Badge>
                )}
                {product.originalPrice && (
                  <Badge className="bg-crimson text-warm-white text-[10px] rounded-sm">
                    {Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100
                    )}
                    % OFF
                  </Badge>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right — Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col"
          >
            {/* Fabric label */}
            <span className="text-label text-gold text-xs tracking-[0.3em] mb-3">
              {product.fabric.toUpperCase()} · {product.occasion.toUpperCase()}
            </span>

            {/* Name */}
            <h1 className="text-display text-charcoal text-3xl sm:text-4xl lg:text-5xl mb-2">
              {product.name}
            </h1>
            <p className="text-editorial text-charcoal/50 text-lg mb-6">
              {product.tagline}
            </p>

            {/* Price */}
            <div className="flex items-center gap-3 mb-8">
              <span className="font-heading text-3xl text-charcoal">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-charcoal/40 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <Separator className="bg-charcoal/5 mb-8" />

            {/* Color Selection */}
            <div className="mb-8">
              <h3 className="text-label text-charcoal text-xs mb-4">
                Color — {product.colors[selectedColorIndex]?.name}
              </h3>
              <div className="flex gap-3">
                {product.colors.map((color, i) => (
                  <button
                    key={color.hex}
                    onClick={() => setSelectedColorIndex(i)}
                    className={`w-10 h-10 rounded-full transition-all duration-300 ${
                      i === selectedColorIndex
                        ? "ring-2 ring-gold ring-offset-2 ring-offset-ivory"
                        : "hover:ring-1 hover:ring-charcoal/20 hover:ring-offset-1"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Craft Details */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "Origin", value: product.craftOrigin },
                { label: "Weave Time", value: product.weaveTime },
                { label: "Weight", value: product.weight },
                { label: "Fabric", value: product.fabric.charAt(0).toUpperCase() + product.fabric.slice(1) + " Silk" },
              ].map((detail) => (
                <div
                  key={detail.label}
                  className="border-l-2 border-gold/10 pl-4"
                >
                  <span className="text-label text-charcoal/30 text-[10px]">
                    {detail.label}
                  </span>
                  <p className="text-sm text-charcoal mt-0.5 font-medium">
                    {detail.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-6">
              <Button
                onClick={handleAddToCart}
                className="flex-1 bg-charcoal text-warm-white hover:bg-charcoal-light text-label py-6 rounded-sm gap-2"
              >
                <ShoppingBag size={16} />
                Add to Bag
              </Button>
              <Button
                variant="outline"
                onClick={() => toggleItem(product.id)}
                className={`px-5 py-6 rounded-sm border-charcoal/10 ${
                  wishlisted ? "bg-red-50 border-red-200" : ""
                }`}
              >
                <Heart
                  size={18}
                  className={
                    wishlisted ? "text-red-500 fill-red-500" : "text-charcoal/50"
                  }
                />
              </Button>
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-charcoal/5 mb-8">
              {[
                { icon: Truck, label: "Free Shipping", sub: "Above ₹15,000" },
                { icon: Shield, label: "Authenticity", sub: "Guaranteed" },
                { icon: Sparkles, label: "Handcrafted", sub: "By Artisans" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center">
                  <Icon size={18} className="mx-auto text-gold mb-1.5" />
                  <p className="text-xs font-medium text-charcoal">{label}</p>
                  <p className="text-[10px] text-charcoal/40">{sub}</p>
                </div>
              ))}
            </div>

            {/* Tabs — Description, Care, Shipping */}
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="bg-champagne rounded-sm w-full">
                <TabsTrigger value="description" className="flex-1 text-label text-xs rounded-sm">
                  Description
                </TabsTrigger>
                <TabsTrigger value="care" className="flex-1 text-label text-xs rounded-sm">
                  Care
                </TabsTrigger>
                <TabsTrigger value="shipping" className="flex-1 text-label text-xs rounded-sm">
                  Shipping
                </TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="mt-4">
                <p className="text-sm text-charcoal/60 leading-relaxed">
                  {product.description}
                </p>
              </TabsContent>
              <TabsContent value="care" className="mt-4">
                <ul className="space-y-2">
                  {product.care.map((instruction) => (
                    <li
                      key={instruction}
                      className="text-sm text-charcoal/60 flex items-start gap-2"
                    >
                      <span className="text-gold mt-0.5">•</span>
                      {instruction}
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="shipping" className="mt-4">
                <div className="space-y-3 text-sm text-charcoal/60">
                  <p>Free shipping on orders above ₹15,000</p>
                  <p>Standard delivery: 5-7 business days</p>
                  <p>Express delivery: 2-3 business days (₹500)</p>
                  <p>All sarees are carefully packaged in premium gift-ready boxes</p>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="bg-champagne section-padding section-spacing">
          <div className="text-center mb-12">
            <span className="text-label text-gold text-xs tracking-[0.3em] block mb-3">
              You May Also Love
            </span>
            <h2 className="text-display text-charcoal text-2xl sm:text-3xl">
              Similar <span className="text-editorial text-gold">Pieces</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* Mobile Sticky Add to Cart */}
      <div className="fixed bottom-0 left-0 right-0 bg-warm-white border-t border-charcoal/5 p-4 flex items-center gap-4 lg:hidden z-40">
        <div className="flex-1">
          <span className="font-heading text-xl text-charcoal">
            {formatPrice(product.price)}
          </span>
        </div>
        <Button
          onClick={handleAddToCart}
          className="bg-charcoal text-warm-white text-label py-5 px-8 rounded-sm gap-2"
        >
          <ShoppingBag size={16} />
          Add to Bag
        </Button>
      </div>
    </div>
  );
}
