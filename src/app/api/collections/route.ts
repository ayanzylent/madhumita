import { NextResponse } from "next/server";
import { collections } from "@/lib/data/collections";

export async function GET() {
  return NextResponse.json({ collections });
}
