import { Link } from "@tanstack/react-router";
import { ShoppingBag, Check, Play, Instagram, RotateCcw, Zap } from "lucide-react";

export function VideoDemoSection() {
  return (
    <section id="video" className="border-t border-border bg-card/50 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-semibold text-muted-foreground">
            <Play className="size-3 text-primary" />
            <span>Workshop & Mekanisme Putar</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Mekanisme Putar Halus 360°
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Saksikan bagaimana tuas kayu presisi memutar belasan foto kenangan berharga dengan
            pendaran cahaya LED warm yang syahdu.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[380px_1fr] items-center max-w-5xl mx-auto">
          {/* Phone Mockup Frame for Instagram Reel */}
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
            <div className="relative rounded-[40px] border-4 border-foreground/15 bg-card p-3 shadow-2xl ring-1 ring-border">
              {/* Speaker Notch */}
              <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-foreground/20" />

              {/* Reel Iframe Container */}
              <div className="relative aspect-[9/16] min-h-[520px] w-full overflow-hidden rounded-[28px] bg-black">
                <iframe
                  src="https://www.instagram.com/reel/DXesKOaE-Gl/embed"
                  className="h-full w-full border-0"
                  scrolling="no"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title="Video Demo Reel Spinning Box Kayu Story"
                />
              </div>

              {/* Home Indicator */}
              <div className="mx-auto mt-2 h-1 w-24 rounded-full bg-foreground/20" />
            </div>

            {/* Instagram Button */}
            <a
              href="https://www.instagram.com/reel/DXesKOaE-Gl/?utm_source=ig_web_copy_link"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/95 px-4 py-1.5 text-xs font-semibold text-foreground shadow-soft backdrop-blur-md hover:bg-muted transition"
            >
              <Instagram className="size-3.5 text-pink-600" />
              <span>Buka di Instagram ↗</span>
            </a>
          </div>

          {/* Video Description & Highlights */}
          <div className="space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Kualitas Pengerjaan
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold">
                Setiap Putaran Menyimpan Cerita Indah
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Video memperlihatkan mekanisme putar hand-crafted dari workshop Kayu Story. Tuas
                kayu dapat diputar 360 derajat untuk memperlihatkan urutan foto spesial bersama
                pasangan, sahabat, atau keluarga secara berurutan.
              </p>
            </div>

            {/* Feature Highlights Grid */}
            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-2xl border border-border bg-card p-3.5 space-y-1 shadow-xs">
                <div className="font-bold flex items-center gap-2 text-foreground">
                  <RotateCcw className="size-4 text-primary" />
                  <span>Mekanisme Putar Presisi</span>
                </div>
                <p className="text-muted-foreground text-[11px] leading-relaxed">
                  Tuas samping kayu halus, memutar hingga 15–16 cetakan foto kenangan tanpa macet.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-3.5 space-y-1 shadow-xs">
                <div className="font-bold flex items-center gap-2 text-foreground">
                  <span className="size-2 rounded-full bg-amber-400"></span>
                  <span>Lampu LED Warm White</span>
                </div>
                <p className="text-muted-foreground text-[11px] leading-relaxed">
                  Pendaran lampu estetik di dalam box menciptakan suasana hangat dan tenang di
                  ruangan kamar.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-3.5 space-y-1 shadow-xs">
                <div className="font-bold flex items-center gap-2 text-foreground">
                  <Zap className="size-4 text-accent" />
                  <span>Charger Port Type-C</span>
                </div>
                <p className="text-muted-foreground text-[11px] leading-relaxed">
                  Praktis dan modern tanpa repot ganti baterai, cukup hubungkan kabel charger
                  Type-C.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-3.5 space-y-1 shadow-xs">
                <div className="font-bold flex items-center gap-2 text-foreground">
                  <Check className="size-4 text-primary" />
                  <span>Gratis Cetak & Pasang Foto</span>
                </div>
                <p className="text-muted-foreground text-[11px] leading-relaxed">
                  Kirimkan foto Anda, tim kami akan mencetak di kertas foto tebal dan memasangnya
                  siap berputar.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to="/toko"
                className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft hover:opacity-95 transition"
              >
                <ShoppingBag className="size-4" />
                <span>Pesan Spinning Box Sekarang</span>
              </Link>

              <a
                href="https://www.instagram.com/reel/DXesKOaE-Gl/?utm_source=ig_web_copy_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4.5 py-2.5 text-xs font-semibold text-foreground hover:bg-muted transition"
              >
                <Instagram className="size-4 text-pink-600" />
                <span>Tonton di Instagram Reels ↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
