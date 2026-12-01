import { Link } from "@tanstack/react-router";
import { ArrowRight, Star, Play } from "lucide-react";

export function HeroSection({ reviewCount }: { reviewCount: number }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-6 pb-12 md:pt-8 md:pb-14 grid items-center gap-8 md:gap-12 md:grid-cols-2">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3.5 py-1 text-xs font-semibold text-foreground/80">
          <span className="size-1.5 rounded-full bg-wood"></span>
          <span>Handcrafted Solid Wood Keepsake Box</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-[1.18] text-foreground tracking-tight">
          Putar Setiap Kenangan dalam Kilau Lampu Hangat.
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-lg">
          Kotak kado kayu berputar personal dengan mekanisme 360° yang halus, pencahayaan LED warm
          white, dan colokan modern Type-C. Sempurna untuk merayakan momen anniversary, wisuda, atau
          ulang tahun orang tercinta.
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Link
            to="/toko"
            className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-3 text-xs sm:text-sm font-bold text-primary-foreground shadow-soft hover:opacity-95 transition"
          >
            <span>Pilih Spinning Box Kamu</span>
            <ArrowRight className="size-4" />
          </Link>

          <a
            href="#video"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4.5 py-3 text-xs sm:text-sm font-semibold hover:bg-muted transition text-foreground"
          >
            <Play className="size-4 text-primary fill-primary/20" />
            <span>Tonton Video Produk</span>
          </a>

          <a
            href="#koleksi"
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-3 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground transition"
          >
            <span>Katalog & Spesifikasi</span>
          </a>
        </div>

        {/* Social Proof */}
        <div className="pt-2.5 border-t border-border/70 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="size-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-medium text-foreground">Rating 5.0 / 5</span>
          </div>
          <span>·</span>
          <span>Berdasarkan {reviewCount}+ ulasan pembeli terverifikasi</span>
          <span>·</span>
          <span className="text-primary font-medium">100% Buatan Pengrajin Lokal</span>
        </div>
      </div>

      {/* Hero Image Showcase */}
      <div className="relative">
        <div className="overflow-hidden rounded-3xl border border-border shadow-soft bg-black/5 aspect-square relative group">
          <img
            src="/spinning-box-pine-premium.jpg"
            alt="Spinning Box Premium Kayu Pinus Solid Kayu Story"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-102"
          />
        </div>

        <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-card/95 p-4 shadow-soft backdrop-blur-md text-xs space-y-1">
          <div className="font-bold flex items-center gap-1.5 text-foreground">
            <span className="size-2 rounded-full bg-accent"></span>
            <span>100% Kayu Pinus Solid Pilihan</span>
          </div>
          <div className="text-muted-foreground text-[11px]">
            Lampu LED Warm White · Port Charger Type-C · Free Photo Printing
          </div>
        </div>
      </div>
    </section>
  );
}
