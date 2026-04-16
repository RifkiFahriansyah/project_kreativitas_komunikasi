"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { Store, ArrowRight } from "lucide-react";
import gsap from "gsap";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 }
      )
        .fromTo(
          subRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.3"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-br from-accent via-background to-secondary"
    >
      {/* Decorative blobs */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <h1
            ref={headingRef}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground
                       leading-[1.1] tracking-tight mb-5 opacity-0"
          >
            Temukan Menu
            <br />
            <span className="text-gradient">Favorit Kamu</span>
          </h1>

          <p
            ref={subRef}
            className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 opacity-0"
          >
            Jelajahi berbagai menu makanan dan minuman dari stan-stan pilihan di
            kantin kampus. Pesan langsung via WhatsApp!
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-3 opacity-0">
            <Link
              href="/sellers"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground
                         px-6 py-3 rounded-xl font-semibold shadow-lg shadow-primary/25
                         hover:bg-primary/90 transition-colors"
            >
              <Store className="w-5 h-5" />
              Lihat Semua Stan
            </Link>
            <Link
              href="#menu"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold
                         text-foreground bg-card shadow-soft hover:shadow-hover transition-shadow"
            >
              Jelajahi Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
