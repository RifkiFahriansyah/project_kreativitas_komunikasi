"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { FoodCard } from "@/components/FoodCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import {
  getAllProducts,
  getFeaturedProducts,
  getCategories,
  searchProducts,
} from "@/lib/services/product-service";
import { staggerContainer, fadeInUp } from "@/lib/animations";

/* ── Inner component that uses useSearchParams ─────────────── */
function MenuSection() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState("all");
  const categories = getCategories();
  const featuredProducts = getFeaturedProducts().slice(0, 4);

  const filteredProducts = useMemo(() => {
    if (queryParam) return searchProducts(queryParam);
    if (selectedCategory === "all") return getAllProducts();
    return getAllProducts().filter((p) => p.category === selectedCategory);
  }, [selectedCategory, queryParam]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Featured Section — only shown when not searching */}
      {!queryParam && (
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14"
        >
          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-2 mb-6"
          >
            <Star className="w-5 h-5 text-primary fill-primary" />
            <h2 className="text-xl font-bold text-foreground">Menu Populer</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product, i) => (
              <FoodCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </motion.section>
      )}

      {/* Explore Menu */}
      <section id="menu">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-6"
        >
          <h2 className="text-xl font-bold text-foreground mb-4">
            {queryParam
              ? `Hasil pencarian "${queryParam}"`
              : "Jelajahi Menu"}
          </h2>
          {!queryParam && (
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          )}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {filteredProducts.map((product, i) => (
            <FoodCard key={product.id} product={product} index={i} />
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-muted-foreground text-lg">
              Tidak ada menu yang ditemukan 😢
            </p>
          </motion.div>
        )}
      </section>
    </div>
  );
}

/* ── Page export ───────────────────────────────────────────── */
export default function HomePage() {
  return (
    <div className="bg-background">
      <HeroSection />
      {/* Suspense boundary required by Next.js for useSearchParams */}
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 py-16 text-center text-muted-foreground">
            Memuat menu…
          </div>
        }
      >
        <MenuSection />
      </Suspense>
    </div>
  );
}
