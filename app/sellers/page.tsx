"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, ChefHat } from "lucide-react";
import { motion } from "framer-motion";
import { getAllSellers } from "@/lib/services/seller-service";
import { fadeInUp, staggerContainer, cardHover, imageZoom } from "@/lib/animations";

export default function SellersPage() {
  const sellers = getAllSellers();

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-accent via-background to-secondary py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight"
          >
            Daftar Stan Kantin
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 text-muted-foreground text-base sm:text-lg"
          >
            Pilih stan favorit Anda dan lihat menu yang tersedia
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sellers.map((seller, i) => (
            <motion.div
              key={seller.id}
              variants={fadeInUp}
              custom={i}
              className="h-full"
            >
              <motion.div
                initial="rest"
                whileHover="hover"
                animate="rest"
                className="h-full"
              >
                <Link
                  href={`/seller/${seller.id}`}
                  className="flex flex-col h-full bg-card rounded-2xl overflow-hidden shadow-soft
                             hover:shadow-hover transition-shadow duration-300 group"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden shrink-0">
                    <motion.div variants={imageZoom} className="w-full h-full">
                      <Image
                        src={seller.image}
                        alt={seller.name}
                        fill
                        sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </motion.div>
                    <div className="absolute top-4 left-4">
                      <div className="bg-primary text-primary-foreground px-3 py-1.5
                                      rounded-xl font-bold text-sm shadow-lg shadow-primary/25">
                        Stan {seller.stanNumber}
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-1.5
                                   group-hover:text-primary transition-colors line-clamp-1">
                      {seller.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed min-h-[2.5rem]">
                      {seller.description}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <ChefHat className="w-4 h-4 shrink-0" />
                        <span>{seller.owner}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>{seller.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 shrink-0" />
                        <span>Kantin Kampus</span>
                      </div>
                    </div>

                    <div className="mt-auto pt-4 border-t border-border/60">
                      <span className="text-sm font-semibold text-primary
                                       group-hover:translate-x-1 transition-transform inline-block">
                        Lihat Menu →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
