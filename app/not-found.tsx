import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-8xl font-extrabold text-primary/20 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Halaman tidak ditemukan
        </h2>
        <p className="text-muted-foreground mb-6">
          Maaf, halaman yang Anda cari tidak tersedia.
        </p>
        <Link
          href="/"
          className="inline-flex px-6 py-3 bg-primary text-primary-foreground rounded-xl
                     font-semibold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
