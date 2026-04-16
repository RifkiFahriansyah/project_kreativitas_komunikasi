"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Flame, Store, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { getProductById, getProductsBySeller } from "@/lib/services/product-service";
import { getSellerById } from "@/lib/services/seller-service";
import { FoodCard } from "@/components/FoodCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = getProductById(id);
  const seller = product ? getSellerById(product.sellerId) : null;

  if (!product || !seller) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Menu tidak ditemukan
          </h2>
          <Link href="/" className="text-primary hover:underline">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = getProductsBySeller(product.sellerId).filter(
    (p) => p.id !== product.id
  );

  const categoryLabels: Record<string, string> = {
    "main-course": "Makanan Utama",
    snacks: "Cemilan",
    drinks: "Minuman",
    desserts: "Dessert",
  };

  const handleWhatsAppOrder = () => {
    const message = `Halo ${seller.owner}, saya ingin memesan ${product.name} seharga Rp ${product.price.toLocaleString("id-ID")}`;
    const whatsappUrl = `https://wa.me/${seller.phone.replace(/^0/, "62")}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary
                       mb-6 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
        </motion.div>

        {/* Main */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl overflow-hidden shadow-soft"
          >
            <div className="relative h-72 sm:h-[400px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width:768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-card rounded-2xl shadow-soft p-6 md:p-8 h-fit"
          >
            {/* Category Badge */}
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full
                             text-xs font-semibold mb-4">
              {categoryLabels[product.category]}
            </span>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-3 tracking-tight">
              {product.name}
            </h1>

            {/* Price */}
            <p className="text-3xl font-extrabold text-primary mb-5">
              Rp {product.price.toLocaleString("id-ID")}
            </p>

            {/* Description */}
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Seller Info */}
            <div className="bg-secondary/50 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2 text-sm">
                <Store className="w-4 h-4 text-primary" />
                Informasi Penjual
              </h3>
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Stan:</span>
                  <Link
                    href={`/seller/${seller.id}`}
                    className="font-semibold text-primary hover:underline"
                  >
                    {seller.name}
                  </Link>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pemilik:</span>
                  <span className="font-semibold text-foreground">{seller.owner}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Telepon:</span>
                  <span className="font-semibold text-foreground">{seller.phone}</span>
                </div>
              </div>
            </div>

            {/* Nutritional Info */}
            {(product.calories || product.ingredients) && (
              <div className="space-y-4 mb-6 pb-6 border-b border-border/60">
                {product.calories && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Flame className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Kalori</p>
                      <p className="font-semibold text-foreground">
                        {product.calories} kcal
                      </p>
                    </div>
                  </div>
                )}

                {product.ingredients && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-2 text-sm">
                      Bahan-bahan:
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {product.ingredients.map((ing, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-secondary rounded-lg text-xs text-foreground font-medium"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* WhatsApp CTA */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleWhatsAppOrder}
              className="w-full bg-green-500 text-white py-3.5 rounded-xl
                         hover:bg-green-600 transition-colors font-semibold
                         shadow-lg shadow-green-500/20 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Pesan via WhatsApp
            </motion.button>

            <p className="text-xs text-muted-foreground text-center mt-3">
              Anda akan diarahkan ke WhatsApp untuk memesan menu ini
            </p>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-14"
          >
            <h2 className="text-xl font-bold text-foreground mb-6">
              Menu Lain dari Stan Ini
            </h2>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {relatedProducts.slice(0, 4).map((p, i) => (
                <FoodCard key={p.id} product={p} index={i} />
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
