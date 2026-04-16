"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, UtensilsCrossed, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Mohon isi semua field");
      return;
    }

    // Mock admin login
    if (email === "admin@foodhub.com" && password === "admin123") {
      setError("");
      alert("Login Admin Berhasil! (Prototype mode)");
      router.push("/admin/dashboard");
    } else {
      setError("Email atau password admin salah");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-slate-900">Admin Panel</span>
          </Link>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
            Portal Administrasi
          </h1>
          <p className="text-slate-500 text-sm">
            Gunakan kredensial admin Anda untuk mengakses dashboard
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                Email Admin
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@foodhub.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 rounded-xl text-sm
                             border border-slate-200 focus:border-slate-900
                             focus:outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password admin"
                  className="w-full pl-10 pr-12 py-3 bg-slate-50 rounded-xl text-sm
                             border border-slate-200 focus:border-slate-900
                             focus:outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400
                             hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-medium border border-red-100"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              className="w-full bg-slate-900 text-white py-3.5 rounded-xl
                         hover:bg-slate-800 transition-colors font-bold shadow-lg shadow-slate-900/10"
            >
              Masuk ke Dashboard
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link href="/login" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">
              Kembali ke Login User
            </Link>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Kantin Kampus Management System</p>
        </div>
      </motion.div>
    </div>
  );
}
