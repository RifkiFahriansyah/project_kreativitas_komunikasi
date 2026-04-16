"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, ChefHat, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { getSellerById } from "@/lib/services/seller-service";
import { getProductsBySeller } from "@/lib/services/product-service";
import { FoodCard } from "@/components/FoodCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function SellerMenuPage({
  params,
}: {
  params: Promise<{ sellerId: string }>;
}) {
  const { sellerId } = use(params);
  const seller = getSellerById(sellerId);
  const sellerProducts = getProductsBySeller(sellerId);

  if (!seller) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Stan tidak ditemukan
          </h2>
          <Link href="/sellers" className="text-primary hover:underline">
            Kembali ke daftar stan
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Link
            href="/sellers"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary
                       mb-6 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Stan
          </Link>
        </motion.div>

        {/* Seller Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-2xl overflow-hidden shadow-soft mb-10"
        >
          <div className="md:flex">
            {/* Image */}
            <div className="md:w-2/5 h-56 md:h-auto relative">
              <Image
                src={seller.image}
                alt={seller.name}
                fill
                sizes="(max-width:768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Info */}
            <div className="md:w-3/5 p-6 md:p-8">
              <div className="inline-block bg-primary text-primary-foreground px-3 py-1
                              rounded-xl font-bold text-sm mb-3 shadow-md shadow-primary/20">
                Stan {seller.stanNumber}
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-foreground mb-2 tracking-tight">
                {seller.name}
              </h1>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {seller.description}
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { icon: ChefHat, label: "Pemilik", value: seller.owner },
                  { icon: Phone, label: "Telepon", value: seller.phone },
                  { icon: MapPin, label: "Lokasi", value: "Kantin Kampus" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                      <p className="text-sm font-semibold text-foreground">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Menu */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-xl font-bold text-foreground mb-6">
            Menu Tersedia ({sellerProducts.length} item)
          </h2>
        </motion.div>

        {sellerProducts.length > 0 ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {sellerProducts.map((product, i) => (
              <FoodCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        ) : (
          <div className="bg-card rounded-2xl p-12 text-center shadow-soft">
            <p className="text-muted-foreground">Belum ada menu yang tersedia</p>
          </div>
        )}
      </div>
    </div>
  );
}
