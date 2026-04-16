import { NextResponse } from "next/server";
import {
  getAllProducts,
  getProductsByCategory,
  getFeaturedProducts,
  searchProducts,
} from "@/lib/services/product-service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");
  const query = searchParams.get("q");

  let data;

  if (query) {
    data = searchProducts(query);
  } else if (featured === "true") {
    data = getFeaturedProducts();
  } else if (category && category !== "all") {
    data = getProductsByCategory(category);
  } else {
    data = getAllProducts();
  }

  return NextResponse.json({ success: true, data, count: data.length });
}
