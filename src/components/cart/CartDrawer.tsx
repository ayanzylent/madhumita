"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store";
import Image from "next/image";
import Link from "next/link";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, updateQuantity, removeItem, totalPrice } = useCartStore();

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-md bg-ivory border-l border-gold/10 flex flex-col">
        <SheetHeader className="pb-4">
          <SheetTitle className="font-heading text-2xl tracking-wider text-charcoal flex items-center gap-3">
            <ShoppingBag size={22} className="text-gold" />
            Your Bag
          </SheetTitle>
        </SheetHeader>

        <Separator className="bg-gold/10" />

        {items.length === 0 ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <div className="w-20 h-20 rounded-full bg-champagne flex items-center justify-center mb-6">
              <ShoppingBag size={32} className="text-gold/50" />
            </div>
            <h3 className="font-heading text-xl text-charcoal mb-2">
              Your bag is empty
            </h3>
            <p className="text-sm text-charcoal/50 mb-8">
              Discover our exquisite collection of handcrafted sarees
            </p>
            <Button
              onClick={onClose}
              asChild
              className="bg-charcoal text-warm-white hover:bg-charcoal-light text-label px-8 py-3 rounded-sm"
            >
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4 scrollbar-hide">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-3 bg-warm-white rounded-sm"
                >
                  {/* Image placeholder */}
                  <div className="w-20 h-24 rounded-sm bg-champagne flex-shrink-0 flex items-center justify-center overflow-hidden relative">
                    <div className="w-full h-full shimmer-loading" />
                    <span className="absolute text-[10px] text-charcoal/30 font-medium">
                      {item.product.fabric.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading text-base text-charcoal truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-xs text-charcoal/50 mt-0.5">
                      {item.product.tagline}
                    </p>

                    {/* Color swatch */}
                    <div className="flex items-center gap-1.5 mt-2">
                      <div
                        className="w-3 h-3 rounded-full border border-charcoal/10"
                        style={{ backgroundColor: item.selectedColor.hex }}
                      />
                      <span className="text-xs text-charcoal/50">
                        {item.selectedColor.name}
                      </span>
                    </div>

                    {/* Price + Quantity */}
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm font-medium text-charcoal">
                        {formatPrice(item.product.price)}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity - 1
                            )
                          }
                          className="w-6 h-6 rounded-sm bg-champagne flex items-center justify-center hover:bg-gold/20 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-medium w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity + 1
                            )
                          }
                          className="w-6 h-6 rounded-sm bg-champagne flex items-center justify-center hover:bg-gold/20 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="w-6 h-6 rounded-sm flex items-center justify-center text-charcoal/30 hover:text-red-500 transition-colors ml-1"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="bg-gold/10" />

            {/* Summary */}
            <div className="py-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-charcoal/60">Subtotal</span>
                <span className="text-lg font-heading text-charcoal">
                  {formatPrice(totalPrice())}
                </span>
              </div>
              <p className="text-xs text-charcoal/40">
                Shipping calculated at checkout
              </p>

              <Button className="w-full bg-charcoal text-warm-white hover:bg-charcoal-light text-label py-6 rounded-sm">
                Place Inquiry
              </Button>

              <button
                onClick={onClose}
                className="w-full text-center text-sm text-charcoal/50 hover:text-gold transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
