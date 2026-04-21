import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/data/products";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  // Get related products (same fabric or collection, excluding current)
  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.fabric === product.fabric || p.collection === product.collection)
    )
    .slice(0, 4);

  return NextResponse.json({ product, related });
}
