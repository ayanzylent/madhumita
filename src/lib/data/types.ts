// ============================================
// Madhumita — Data Types
// ============================================

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  images: string[];
  textureImage: string;
  fabric: "banarasi" | "kanjivaram" | "chanderi" | "organza";
  occasion: "bridal" | "festive" | "casual" | "party";
  colors: ProductColor[];
  weight: string;
  craftOrigin: string;
  weaveTime: string;
  care: string[];
  description: string;
  featured: boolean;
  bestseller: boolean;
  collection: string;
  createdAt: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  heroImage: string;
  productCount: number;
  accent: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: ProductColor;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  image: string;
}
