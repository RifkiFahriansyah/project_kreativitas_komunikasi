"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, UtensilsCrossed, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginType, setLoginType] = useState<"user" | "seller">("user");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Mohon isi semua field");
      return;
    }

    // Mock login for prototype
    setError("");
    alert("Login berhasil! (Prototype mode)");
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-background to-secondary
                    flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
            <div className="w-11 h-11 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
              <UtensilsCrossed className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-foreground">Kantin Kampus</span>
          </Link>
          <h1 className="text-2xl font-extrabold text-foreground mb-1">
            Selamat Datang!
          </h1>
          <p className="text-muted-foreground text-sm">
            Masuk ke akun Anda untuk melanjutkan
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-card rounded-2xl shadow-soft p-7">
          {/* Toggle */}
          <div className="flex gap-1 mb-6 p-1 bg-secondary rounded-xl">
            {(["user", "seller"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setLoginType(type)}
                className={`relative flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  loginType === type
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {loginType === type && (
                  <motion.div
                    layoutId="login-toggle"
                    className="absolute inset-0 bg-card rounded-lg shadow-sm -z-0"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">
                  {type === "user" ? "Mahasiswa" : "Penjual"}
                </span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={loginType === "user" ? "user@foodhub.com" : "seller1@foodhub.com"}
                  className="w-full pl-10 pr-4 py-2.5 bg-secondary/60 rounded-xl text-sm
                             border border-transparent focus:border-primary/30
                             focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full pl-10 pr-12 py-2.5 bg-secondary/60 rounded-xl text-sm
                             border border-transparent focus:border-primary/30
                             focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground
                             hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Demo Credentials */}
            <div className="bg-accent rounded-xl p-3">
              <p className="text-xs font-semibold text-accent-foreground mb-0.5">
                {loginType === "user" ? "Demo Mahasiswa:" : "Demo Penjual:"}
              </p>
              <p className="text-xs text-muted-foreground">
                Email: {loginType === "user" ? "user@foodhub.com" : "seller1@foodhub.com"}
              </p>
              <p className="text-xs text-muted-foreground">
                Password: {loginType === "user" ? "user123" : "seller123"}
              </p>
            </div>

            {/* Error */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-destructive font-medium"
              >
                {error}
              </motion.p>
            )}

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-xl
                         hover:bg-primary/90 transition-colors font-semibold
                         shadow-lg shadow-primary/20"
            >
              Masuk
            </motion.button>
          </form>

          {/* Links */}
          <div className="mt-5 text-center space-y-1.5">
            <Link href="/" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Lanjut sebagai Guest
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
