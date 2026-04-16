import { NextResponse } from "next/server";
import { getSellerById } from "@/lib/services/seller-service";
import { getProductsBySeller } from "@/lib/services/product-service";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const seller = getSellerById(id);

  if (!seller) {
    return NextResponse.json(
      { success: false, error: "Seller not found" },
      { status: 404 }
    );
  }

  const products = getProductsBySeller(id);
  return NextResponse.json({ success: true, data: { ...seller, products } });
}
