import { products, categories, type Product } from "@/lib/data/products";

export function getAllProducts(): Product[] {
  return products;
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsBySeller(sellerId: string): Product[] {
  return products.filter((p) => p.sellerId === sellerId);
}

export function getCategories() {
  return categories.map((cat) => ({
    ...cat,
    count:
      cat.id === "all"
        ? products.length
        : products.filter((p) => p.category === cat.id).length,
  }));
}

export function searchProducts(query: string): Product[] {
  const lower = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lower) ||
      p.description.toLowerCase().includes(lower)
  );
}
