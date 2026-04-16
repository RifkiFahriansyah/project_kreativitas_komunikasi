import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <UtensilsCrossed className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-foreground">Kantin Kampus</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Platform digital kantin kampus — temukan menu favoritmu dari
              berbagai stan pilihan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">
              Navigasi
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/sellers" className="hover:text-primary transition-colors">
                  Daftar Stan
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-primary transition-colors">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">
              Informasi
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Kantin Kampus berlokasi di gedung pusat kegiatan mahasiswa. Buka
              setiap hari Senin – Sabtu, pukul 07.00 – 17.00 WIB.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Kantin Kampus. Dibuat dengan ❤️ untuk
          mahasiswa.
        </div>
      </div>
    </footer>
  );
}
