"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/lib/data/types";

const fabricOptions = [
  { value: "banarasi", label: "Banarasi" },
  { value: "kanjivaram", label: "Kanjivaram" },
  { value: "chanderi", label: "Chanderi" },
  { value: "organza", label: "Organza" },
];

const occasionOptions = [
  { value: "bridal", label: "Bridal" },
  { value: "festive", label: "Festive" },
  { value: "casual", label: "Casual" },
  { value: "party", label: "Party Wear" },
];

const sortOptions = [
  { value: "default", label: "Bestselling" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
];

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("default");
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (sort !== "default") params.set("sort", sort);
      if (selectedFabrics.length === 1) params.set("fabric", selectedFabrics[0]);
      if (selectedOccasions.length === 1) params.set("occasion", selectedOccasions[0]);
      if (priceRange[0] > 0) params.set("minPrice", priceRange[0].toString());
      if (priceRange[1] < 100000) params.set("maxPrice", priceRange[1].toString());

      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();

      let filtered = data.products as Product[];

      // Client-side multi-filter for multiple selections
      if (selectedFabrics.length > 1) {
        filtered = filtered.filter((p) => selectedFabrics.includes(p.fabric));
      }
      if (selectedOccasions.length > 1) {
        filtered = filtered.filter((p) => selectedOccasions.includes(p.occasion));
      }

      setProducts(filtered);
    } catch {
      console.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  }, [sort, selectedFabrics, selectedOccasions, priceRange]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const toggleFabric = (fabric: string) => {
    setSelectedFabrics((prev) =>
      prev.includes(fabric) ? prev.filter((f) => f !== fabric) : [...prev, fabric]
    );
  };

  const toggleOccasion = (occasion: string) => {
    setSelectedOccasions((prev) =>
      prev.includes(occasion) ? prev.filter((o) => o !== occasion) : [...prev, occasion]
    );
  };

  const clearFilters = () => {
    setSelectedFabrics([]);
    setSelectedOccasions([]);
    setPriceRange([0, 100000]);
    setSort("default");
  };

  const activeFilterCount = selectedFabrics.length + selectedOccasions.length + (priceRange[0] > 0 || priceRange[1] < 100000 ? 1 : 0);

  // Filter sidebar content (shared between desktop & mobile)
  const FilterContent = () => (
    <div className="space-y-8">
      {/* Fabric */}
      <div>
        <h3 className="text-label text-charcoal mb-4 text-xs">Fabric</h3>
        <div className="space-y-3">
          {fabricOptions.map((fabric) => (
            <label
              key={fabric.value}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <Checkbox
                checked={selectedFabrics.includes(fabric.value)}
                onCheckedChange={() => toggleFabric(fabric.value)}
              />
              <span className="text-sm text-charcoal/70 group-hover:text-charcoal transition-colors">
                {fabric.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <Separator className="bg-charcoal/5" />

      {/* Occasion */}
      <div>
        <h3 className="text-label text-charcoal mb-4 text-xs">Occasion</h3>
        <div className="space-y-3">
          {occasionOptions.map((occasion) => (
            <label
              key={occasion.value}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <Checkbox
                checked={selectedOccasions.includes(occasion.value)}
                onCheckedChange={() => toggleOccasion(occasion.value)}
              />
              <span className="text-sm text-charcoal/70 group-hover:text-charcoal transition-colors">
                {occasion.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <Separator className="bg-charcoal/5" />

      {/* Price Range */}
      <div>
        <h3 className="text-label text-charcoal mb-4 text-xs">Price Range</h3>
        <Slider
          value={priceRange}
          onValueChange={(v) => setPriceRange(v as [number, number])}
          min={0}
          max={100000}
          step={5000}
          className="mb-4"
        />
        <div className="flex justify-between text-xs text-charcoal/50">
          <span>₹{priceRange[0].toLocaleString("en-IN")}</span>
          <span>₹{priceRange[1].toLocaleString("en-IN")}</span>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <>
          <Separator className="bg-charcoal/5" />
          <Button
            variant="outline"
            onClick={clearFilters}
            className="w-full text-label text-xs"
          >
            Clear All Filters
          </Button>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-ivory pt-24">
      {/* Page Header */}
      <div className="section-padding pt-8 pb-12 text-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-label text-gold text-xs tracking-[0.3em] block mb-3"
        >
          Shop
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-display text-charcoal text-3xl sm:text-4xl md:text-5xl mb-3"
        >
          Our <span className="text-editorial text-gold">Collection</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-charcoal/50 text-sm"
        >
          {products.length} handcrafted pieces
        </motion.p>
      </div>

      <div className="section-padding pb-20">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 gap-4">
          {/* Mobile Filter Toggle */}
          <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="lg:hidden flex items-center gap-2 text-label text-xs rounded-sm"
              >
                <SlidersHorizontal size={14} />
                Filters
                {activeFilterCount > 0 && (
                  <Badge className="bg-gold text-charcoal text-[10px] h-4 w-4 p-0 flex items-center justify-center rounded-full">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 bg-ivory">
              <SheetHeader>
                <SheetTitle className="font-heading text-xl text-charcoal">
                  Filters
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterContent />
              </div>
            </SheetContent>
          </Sheet>

          {/* Active filter chips */}
          <div className="hidden lg:flex items-center gap-2 flex-wrap flex-1">
            {selectedFabrics.map((f) => (
              <Badge
                key={f}
                variant="outline"
                className="text-xs rounded-sm border-gold/30 text-charcoal/70 flex items-center gap-1 cursor-pointer hover:bg-gold/10"
                onClick={() => toggleFabric(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
                <X size={10} />
              </Badge>
            ))}
            {selectedOccasions.map((o) => (
              <Badge
                key={o}
                variant="outline"
                className="text-xs rounded-sm border-gold/30 text-charcoal/70 flex items-center gap-1 cursor-pointer hover:bg-gold/10"
                onClick={() => toggleOccasion(o)}
              >
                {o.charAt(0).toUpperCase() + o.slice(1)}
                <X size={10} />
              </Badge>
            ))}
          </div>

          {/* Sort */}
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-48 text-xs text-label rounded-sm bg-warm-white">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="text-xs"
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28">
              <h2 className="font-heading text-xl text-charcoal mb-6">
                Filters
              </h2>
              <FilterContent />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-3">
                    <div className="aspect-editorial rounded-sm shimmer-loading" />
                    <div className="h-4 w-3/4 rounded shimmer-loading" />
                    <div className="h-3 w-1/2 rounded shimmer-loading" />
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-heading text-2xl text-charcoal/30 mb-4">
                  No sarees found
                </p>
                <p className="text-sm text-charcoal/40 mb-6">
                  Try adjusting your filters
                </p>
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="text-label text-xs"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                {products.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
