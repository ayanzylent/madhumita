"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Heart } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { CartDrawer } from "@/components/cart/CartDrawer";

const navLinks = [
  { href: "/#hero", label: "Home" },
  { href: "/#collections", label: "Collections" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, toggleCart, isOpen: isCartOpen } = useCartStore();

  const isHomePage = pathname === "/";

  const headerBgClass = isHomePage
    ? (isScrolled ? "glass-nav py-5" : "bg-transparent py-8")
    : (isScrolled ? "bg-ivory/95 backdrop-blur-xl border-b border-charcoal/10 py-4 lg:py-5 shadow-sm" : "bg-ivory/90 backdrop-blur-xl border-b border-charcoal/5 py-5 lg:py-6");

  const mainTextColor = isHomePage ? "text-warm-white" : "text-charcoal";
  const mutedTextColor = isHomePage ? "text-warm-white/80" : "text-charcoal/80";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBgClass}`}
      >
        <div className="section-padding flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden ${mainTextColor} hover:text-gold transition-colors z-50`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Nav — Left */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.slice(0, 3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-label ${mutedTextColor} hover:text-gold transition-colors duration-300 relative group`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Logo — Center */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <h1 className={`text-2xl md:text-3xl font-heading tracking-[0.15em] ${mainTextColor} uppercase`}>
              <span className="text-gold-gradient font-light">Madhumita</span>
            </h1>
          </Link>

          {/* Desktop Nav — Right */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.slice(3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-label ${mutedTextColor} hover:text-gold transition-colors duration-300 relative group`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className={`${mutedTextColor} hover:text-gold transition-colors`}
              aria-label="Wishlist"
            >
              <Heart size={20} />
            </Link>

            {/* Cart */}
            <button
              onClick={toggleCart}
              className={`${mutedTextColor} hover:text-gold transition-colors relative`}
              aria-label="Open cart"
            >
              <ShoppingBag size={20} />
              {totalItems() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-4 h-4 bg-gold text-charcoal text-[10px] font-medium rounded-full flex items-center justify-center"
                >
                  {totalItems()}
                </motion.span>
              )}
            </button>
          </nav>

          {/* Mobile — Cart Icon */}
          <button
            onClick={toggleCart}
            className={`lg:hidden ${mutedTextColor} hover:text-gold transition-colors relative`}
            aria-label="Open cart"
          >
            <ShoppingBag size={22} />
            {totalItems() > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold text-charcoal text-[10px] font-medium rounded-full flex items-center justify-center">
                {totalItems()}
              </span>
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-charcoal/95 backdrop-blur-xl flex flex-col items-center justify-center lg:hidden"
          >
            {/* Corner ornaments */}
            <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-gold/30" />
            <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-gold/30" />
            <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-gold/30" />
            <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-gold/30" />

            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-3xl font-heading text-warm-white hover:text-gold transition-colors tracking-wider"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-16 text-editorial text-gold/60 text-sm"
            >
              Where Silk Meets Soul
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <CartDrawer open={isCartOpen} onClose={() => useCartStore.getState().closeCart()} />
    </>
  );
}
