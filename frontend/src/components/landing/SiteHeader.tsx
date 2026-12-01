import { Link } from "@tanstack/react-router";
import { ShoppingBag, Play } from "lucide-react";
export function SiteHeader({
  reviewCount,
  promoExpiry,
}: {
  reviewCount: number;
  promoExpiry: string;
}) {
  return (
    <>
      <div className="border-b border-border bg-sidebar px-6 py-2 text-xs text-sidebar-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-sidebar-primary/20 border border-sidebar-primary/40 px-2.5 py-0.5 text-[10px] font-semibold text-sidebar-primary">
              Penawaran Terbatas
            </span>
            <span className="font-medium text-[11px] sm:text-xs">
              Gratis Cetak & Pasang 16 Foto Kenangan · Promo Spesial hingga {promoExpiry}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-sidebar-foreground/80 text-[11px]">
            <span>Charger Type-C & Lampu LED Warm</span>
            <span>·</span>
            <span>Garansi Pengiriman Aman</span>
            <span>·</span>
            <Link to="/login" className="hover:underline font-semibold text-sidebar-primary">
              Masuk Akun
            </Link>
          </div>
        </div>
      </div>

      {/* Main Brand Navigation */}
      <header className="sticky top-0 z-30 border-b border-border/80 bg-card/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2.5">
          <div className="flex items-center gap-8 lg:gap-10">
            <Link
              to="/"
              className="flex items-center group shrink-0"
              title="Kayu Story — Every Wood Tells a Story"
            >
              <img
                src="/kayu-story-logo.png"
                alt="Kayu Story — Every Wood Tells a Story"
                className="h-9 sm:h-10 w-auto object-contain transition group-hover:opacity-90"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold text-muted-foreground">
              <a
                href="#video"
                className="hover:text-foreground transition flex items-center gap-1.5"
              >
                <Play className="size-3 text-primary" />
                <span>Video Workshop</span>
              </a>
              <a href="#koleksi" className="hover:text-foreground transition">
                Koleksi Box
              </a>
              <a href="#lineup" className="hover:text-foreground transition">
                Varian Kayu
              </a>
              <a href="#cara-pesan" className="hover:text-foreground transition">
                Cara Pesan
              </a>
              <a href="#lacak" className="hover:text-foreground transition">
                Lacak Pesanan
              </a>
              <a href="#testimoni" className="hover:text-foreground transition">
                Ulasan Pembeli ({reviewCount})
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/login"
              className="rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold hover:bg-muted transition text-foreground"
            >
              Masuk
            </Link>
            <Link
              to="/toko"
              className="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-soft hover:opacity-95 transition"
            >
              <ShoppingBag className="size-3.5" />
              <span>Pesan Kado</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
