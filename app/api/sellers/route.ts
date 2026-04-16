import { NextResponse } from "next/server";
import { getAllSellers } from "@/lib/services/seller-service";

export async function GET() {
  const data = getAllSellers();
  return NextResponse.json({ success: true, data, count: data.length });
}
