"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ShoppingBag, 
  LogOut,
  UtensilsCrossed,
  Edit,
  Trash2,
  Plus,
  TrendingUp,
  DollarSign,
  Package,
  Eye,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getProductsBySeller } from "@/lib/services/product-service";
import { getSellerById } from "@/lib/services/seller-service";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function SellerDashboardPage() {
  // Mock logged in user as Seller-1 (Pak Budi)
  const sellerId = "seller-1";
  const seller = getSellerById(sellerId);
  const products = getProductsBySeller(sellerId);

  const totalRevenueMock = products.reduce((sum, p) => sum + p.price, 0);
  const avgPrice = products.length > 0 ? Math.round(totalRevenueMock / products.length) : 0;
  const popularCount = products.filter(p => p.featured).length;

  const stats = [
    { label: "Menu Aktif", value: products.length, icon: Package, color: "bg-primary" },
    { label: "Rata-rata Harga", value: `Rp ${avgPrice.toLocaleString()}`, icon: DollarSign, color: "bg-green-600" },
    { label: "Menu Populer", value: popularCount, icon: TrendingUp, color: "bg-blue-600" },
  ];

  if (!seller) return <div>Seller not found</div>;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Seller Nav */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
                <UtensilsCrossed className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 block leading-none">Seller Dashboard</span>
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider">{seller.name}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <Link href={`/seller/${sellerId}`} className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
                Pratinjau Toko
              </Link>
              <Link href="/login" className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-bold hover:bg-red-100 transition-colors">
                <LogOut className="w-3.5 h-3.5" />
                Keluar
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Halo, {seller.owner}!</h1>
            <p className="text-slate-500">Kelola stan Anda dan update menu makanan terbaru.</p>
          </div>
          <button className="flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20 w-fit">
             <Plus className="w-4 h-4" />
             Tambah Menu Baru
          </button>
        </div>

        {/* Stats Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              custom={i}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
            >
              <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-black/5`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Menu Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Daftar Menu Makanan</h3>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Total {products.length} Items
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">Menu</th>
                  <th className="px-6 py-4">Kategori</th>
                  <th className="px-6 py-4">Harga</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img src={product.image} className="w-12 h-12 rounded-xl object-cover ring-2 ring-slate-100" />
                        <div>
                           <p className="text-sm font-bold text-slate-900">{product.name}</p>
                           <p className="text-xs text-slate-400 line-clamp-1">{product.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[10px] font-black text-slate-500 bg-slate-100 px-2 py-1 rounded-md uppercase tracking-wider">{product.category}</span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">
                       Rp {product.price.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                       {product.featured ? (
                         <span className="px-2 py-1 bg-primary/10 text-primary rounded-md text-[9px] font-black uppercase tracking-wider border border-primary/20">POPULER</span>
                       ) : (
                         <span className="px-2 py-1 bg-slate-50 text-slate-400 rounded-md text-[9px] font-black uppercase tracking-wider border border-slate-100">NORMAL</span>
                       )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                         <Link href={`/product/${product.id}`} className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                            <Eye className="w-4 h-4" />
                         </Link>
                         <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                            <Edit className="w-4 h-4" />
                         </button>
                         <button className="p-2 text-red-400 hover:text-red-600 transition-colors">
                            <Trash2 className="w-4 h-4" />
                         </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {products.length === 0 && (
            <div className="p-16 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Package className="w-8 h-8 text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium mb-4">Belum ada menu yang ditambahkan.</p>
              <button className="text-primary font-bold text-sm hover:underline flex items-center gap-1 mx-auto">
                Tambah menu pertama <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
