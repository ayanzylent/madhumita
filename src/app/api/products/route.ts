import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/data/products";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  let filtered = [...products];

  // Filter by fabric
  const fabric = searchParams.get("fabric");
  if (fabric) {
    filtered = filtered.filter((p) => p.fabric === fabric);
  }

  // Filter by occasion
  const occasion = searchParams.get("occasion");
  if (occasion) {
    filtered = filtered.filter((p) => p.occasion === occasion);
  }

  // Filter by collection
  const collection = searchParams.get("collection");
  if (collection) {
    filtered = filtered.filter((p) => p.collection === collection);
  }

  // Filter by price range
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  if (minPrice) filtered = filtered.filter((p) => p.price >= Number(minPrice));
  if (maxPrice) filtered = filtered.filter((p) => p.price <= Number(maxPrice));

  // Filter by featured
  const featured = searchParams.get("featured");
  if (featured === "true") {
    filtered = filtered.filter((p) => p.featured);
  }

  // Filter by bestseller
  const bestseller = searchParams.get("bestseller");
  if (bestseller === "true") {
    filtered = filtered.filter((p) => p.bestseller);
  }

  // Sort
  const sort = searchParams.get("sort");
  switch (sort) {
    case "price_asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price_desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      filtered.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    default:
      // Bestseller first, then featured, then newest
      filtered.sort((a, b) => {
        if (a.bestseller !== b.bestseller) return b.bestseller ? 1 : -1;
        if (a.featured !== b.featured) return b.featured ? 1 : -1;
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
  }

  return NextResponse.json({
    products: filtered,
    total: filtered.length,
  });
}
