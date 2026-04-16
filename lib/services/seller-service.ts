import { sellers, type Seller } from "@/lib/data/sellers";

export function getAllSellers(): Seller[] {
  return sellers;
}

export function getSellerById(id: string): Seller | undefined {
  return sellers.find((s) => s.id === id);
}
