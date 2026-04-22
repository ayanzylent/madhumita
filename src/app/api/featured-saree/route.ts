import { NextResponse } from "next/server";

export async function GET() {
  const featuredSaree = {
    badge: "✦ Bestseller",
    category: "Featured Piece",
    title: "Royal Zari",
    subtitle: "Banarasi",
    description:
      "A resplendent Banarasi silk saree adorned with intricate gold zari work. The pallu features a magnificent peacock motif — each thread hand-woven with meticulous precision over 25–30 days.",
    details: [
      { label: "Fabric", value: "Pure Silk" },
      { label: "Origin", value: "Varanasi" },
      { label: "Weave Time", value: "25–30 Days" },
      { label: "Weight", value: "650g" },
    ],
    originalPrice: "₹55,000",
    discountedPrice: "₹48,500",
    slug: "royal-zari-banarasi",
    image: "/images/products/banarasi-01.png",
  };

  return NextResponse.json(featuredSaree);
}
