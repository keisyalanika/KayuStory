import { Link } from "@tanstack/react-router";

import type { KSGStudio } from "@/shared/ksg";

export function SiteFooter({ studio }: { studio: KSGStudio }) {
  return (
    <footer className="mt-auto border-t border-border bg-card py-10 text-xs text-muted-foreground">
      <div className="mx-auto max-w-6xl px-6 grid gap-8 md:grid-cols-4">
        <div className="space-y-3 md:col-span-2">
          <Link to="/" className="inline-block">
            <img
              src="/kayu-story-logo.png"
              alt="Kayu Story — Every Wood Tells a Story"
              className="h-9 w-auto object-contain mb-1"
            />
          </Link>
          <p className="text-xs leading-relaxed max-w-sm text-muted-foreground">
            Studio kerajinan kado kayu personal berbasis di {studio.city}. Menghadirkan kotak
            kenangan putar presisi berbahan kayu solid alami dengan sentuhan lampu LED hangat.
          </p>
          <div className="text-[11px] text-muted-foreground pt-1 space-y-1">
            <div>
              WhatsApp: {studio.whatsapp} · Jam Operasional: {studio.hours}
            </div>
            <div>Workshop: {studio.workshop}</div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="font-bold text-foreground uppercase tracking-wider text-[11px]">
            Koleksi Kado
          </div>
          <div>
            <a href="#koleksi" className="hover:text-foreground transition">
              Spinning Box Premium
            </a>
          </div>
          <div>
            <a href="#koleksi" className="hover:text-foreground transition">
              Spinning Box Lite
            </a>
          </div>
          <div>
            <a href="#lineup" className="hover:text-foreground transition">
              Varian Kayu & Warna
            </a>
          </div>
          <div>
            <Link to="/toko" className="hover:text-foreground transition">
              Pesan Kado Sekarang
            </Link>
          </div>
        </div>

        <div className="space-y-2">
          <div className="font-bold text-foreground uppercase tracking-wider text-[11px]">
            Bantuan & Akun
          </div>
          <div>
            <a href="#cara-pesan" className="hover:text-foreground transition">
              Cara Pemesanan
            </a>
          </div>
          <div>
            <a href="#lacak" className="hover:text-foreground transition">
              Lacak Status Pesanan
            </a>
          </div>
          <div>
            <Link to="/login" className="hover:text-foreground transition">
              Masuk Akun Pelanggan
            </Link>
          </div>
          <div>
            <Link to="/login" className="hover:text-foreground transition">
              Portal Staff Admin
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 mt-8 pt-5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
        <span>© 2026 Kayu Story · Every Wood Tells a Story. All rights reserved.</span>
        <span className="text-muted-foreground">Crafted with care in Indonesia</span>
      </div>
    </footer>
  );
}
