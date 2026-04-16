"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Store } from "lucide-react";
import { cardHover, fadeInUp, imageZoom } from "@/lib/animations";
import type { Product } from "@/lib/data/products";
import { sellers } from "@/lib/data/sellers";

interface FoodCardProps {
  product: Product;
  index?: number;
}

const categoryLabels: Record<string, string> = {
  "main-course": "Makanan Utama",
  snacks: "Cemilan",
  drinks: "Minuman",
  desserts: "Dessert",
};

export function FoodCard({ product, index = 0 }: FoodCardProps) {
  const seller = sellers.find((s) => s.id === product.sellerId);

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      custom={index}
      className="h-full"
    >
      <motion.div initial="rest" whileHover="hover" animate="rest" className="h-full">
        <Link
          href={`/product/${product.id}`}
          className="flex flex-col h-full bg-card rounded-2xl overflow-hidden shadow-soft
                     hover:shadow-hover transition-shadow duration-300 group"
        >
          {/* Image Container */}
          <div className="relative h-44 overflow-hidden shrink-0">
            <motion.div variants={imageZoom} className="w-full h-full">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                className="object-cover"
              />
            </motion.div>

            {/* Featured Badge */}
            {product.featured && (
              <div className="absolute top-3 right-3 bg-primary text-primary-foreground
                              px-2.5 py-0.5 rounded-full text-xs font-semibold
                              shadow-md shadow-primary/30">
                ⭐ Populer
              </div>
            )}

            {/* Stan Badge */}
            <div className="absolute top-3 left-3 bg-foreground/70 text-white
                            backdrop-blur-sm px-2 py-0.5 rounded-md text-xs font-medium">
              Stan {seller?.stanNumber}
            </div>
          </div>

          {/* Info */}
          <div className="p-4 flex flex-col flex-1">
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
              {categoryLabels[product.category]}
            </span>

            <h3 className="font-semibold text-foreground mt-1 mb-1.5 line-clamp-1 min-h-[1.5rem]
                           group-hover:text-primary transition-colors">
              {product.name}
            </h3>

            <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem] mb-3 leading-relaxed">
              {product.description}
            </p>

            {/* Seller */}
            {seller && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                <Store className="w-3 h-3" />
                <span className="line-clamp-1">{seller.owner}</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center justify-between pt-3 border-t border-border/60 mt-auto">
              <span className="text-lg font-bold text-primary">
                Rp {product.price.toLocaleString("id-ID")}
              </span>
              <span className="text-xs text-primary font-medium group-hover:translate-x-0.5 transition-transform">
                Detail →
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}
