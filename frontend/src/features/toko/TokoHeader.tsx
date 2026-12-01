import { Link } from "@tanstack/react-router";
import { LogOut, Package, Star } from "lucide-react";
import type { TokoReadyState } from "./useTokoState";

export function TokoHeader({ toko }: { toko: TokoReadyState }) {
  const { currentUser, activeTab, setActiveTab, orders, reviews, handleLogout } = toko;

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2.5">
        <Link
          to="/"
          className="flex items-center gap-3 group"
          title="Kayu Story — Every Wood Tells a Story"
        >
          <img
            src="/kayu-story-logo.png"
            alt="Kayu Story — Every Wood Tells a Story"
            className="h-9 sm:h-10 w-auto object-contain transition group-hover:opacity-90"
          />
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setActiveTab("pesan")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              activeTab === "pesan"
                ? "bg-wood text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            Pesan Kado
          </button>

          {/* Tab Ulasan (Sebelum Beli) */}
          <button
            onClick={() => setActiveTab("ulasan")}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              activeTab === "ulasan"
                ? "bg-wood text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            <span>Ulasan Pembeli ({reviews.length})</span>
          </button>

          {/* Tab Pesanan Saya */}
          <button
            onClick={() => setActiveTab("pesanan-saya")}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              activeTab === "pesanan-saya"
                ? "bg-wood text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <Package className="size-3.5" />
            <span>Pesanan Saya</span>
            <span className="rounded-full bg-secondary px-1.5 py-0.2 text-[10px] text-primary font-bold">
              {orders.length}
            </span>
          </button>

          {/* Profile Menu */}
          <div className="flex items-center gap-2 pl-2 border-l border-border">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs font-bold text-foreground">
                {currentUser?.name || "Keisya Lanika"}
              </span>
              <span className="text-[10px] text-muted-foreground">Pelanggan</span>
            </div>
            <button
              onClick={handleLogout}
              title="Keluar / Ganti Akun"
              className="flex size-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition"
            >
              <LogOut className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
