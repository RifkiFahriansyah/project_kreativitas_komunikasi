"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  LogOut,
  UtensilsCrossed,
  Edit,
  Trash2,
  Plus,
  TrendingUp,
  Store,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getAllProducts } from "@/lib/services/product-service";
import { getAllSellers } from "@/lib/services/seller-service";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "sellers" | "menus">("overview");
  const products = getAllProducts();
  const sellers = getAllSellers();

  const stats = [
    { label: "Total Stan", value: sellers.length, icon: Store, color: "bg-primary" },
    { label: "Total Menu", value: products.length, icon: ShoppingBag, color: "bg-blue-600" },
    { label: "Kategori", value: 4, icon: TagIcon, color: "bg-sky-500" },
    { label: "Pengunjung", value: "1.2k", icon: TrendingUp, color: "bg-indigo-500" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Nav */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 block leading-none">Admin Panel</span>
                <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Kantin Kampus</span>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <Link href="/" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
                Lihat Web
              </Link>
              <Link href="/admin/login" className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-bold hover:bg-red-100 transition-colors">
                <LogOut className="w-3.5 h-3.5" />
                Keluar
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Dashboard</h1>
          <p className="text-slate-500">Selamat datang kembali! Berikut ringkasan kantin hari ini.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 p-1 bg-slate-200/50 rounded-xl w-fit">
          {[
            { id: "overview", label: "Ringkasan", icon: LayoutDashboard },
            { id: "sellers", label: "Daftar Stan", icon: Users },
            { id: "menus", label: "Semua Menu", icon: ShoppingBag },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
              </div>

              {/* Recent Active Sellers */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-slate-900">Stan Terpopuler</h3>
                    <Link href="/admin/dashboard" onClick={() => setActiveTab("sellers")} className="text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors">LIHAT SEMUA</Link>
                  </div>
                  <div className="space-y-4">
                    {sellers.slice(0, 4).map((seller) => (
                      <div key={seller.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors group">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-600">
                             {seller.stanNumber}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{seller.name}</p>
                            <p className="text-xs text-slate-400">{seller.owner}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-900 transition-colors" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-slate-900">Menu Terbaru</h3>
                    <Link href="/admin/dashboard" onClick={() => setActiveTab("menus")} className="text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors">LIHAT SEMUA</Link>
                  </div>
                  <div className="space-y-4">
                    {products.slice(0, 4).map((product) => (
                      <div key={product.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors group">
                        <div className="flex items-center gap-4">
                          <img src={product.image} className="w-10 h-10 rounded-lg object-cover" />
                          <div>
                            <p className="text-sm font-bold text-slate-900">{product.name}</p>
                            <p className="text-xs text-slate-400">Rp {product.price.toLocaleString()}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-900 transition-colors" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "sellers" && (
            <motion.div
              key="sellers"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Manajemen Stan</h3>
                <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10">
                   <Plus className="w-4 h-4" />
                   Tambah Stan
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-4">Stan</th>
                      <th className="px-6 py-4">Nama & Deskripsi</th>
                      <th className="px-6 py-4">Pemilik</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sellers.map((seller) => (
                      <tr key={seller.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="w-10 h-10 bg-slate-900 text-white rounded-lg flex items-center justify-center font-bold text-xs ring-4 ring-slate-100">
                            {seller.stanNumber}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-slate-900">{seller.name}</p>
                          <p className="text-xs text-slate-400 line-clamp-1">{seller.description}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600 font-medium">
                          {seller.owner}
                        </td>
                        <td className="px-6 py-4">
                           <span className="px-2.5 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-wider">AKTIF</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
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
            </motion.div>
          )}

          {activeTab === "menus" && (
            <motion.div
              key="menus"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100">
                <h3 className="font-bold text-slate-900">Semua Menu Makanan</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-4">Menu</th>
                      <th className="px-6 py-4">Kategori</th>
                      <th className="px-6 py-4">Harga</th>
                      <th className="px-6 py-4 text-right">Stan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <img src={product.image} className="w-12 h-12 rounded-xl object-cover" />
                            <div>
                               <p className="text-sm font-bold text-slate-900">{product.name}</p>
                               <p className="text-xs text-slate-400 line-clamp-1">{product.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{product.category}</span>
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-slate-900">
                           Rp {product.price.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-right">
                           <span className="text-xs font-bold text-slate-400">Stan {sellers.find(s => s.id === product.sellerId)?.stanNumber}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function TagIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
      <path d="M7 7h.01" />
    </svg>
  );
}
