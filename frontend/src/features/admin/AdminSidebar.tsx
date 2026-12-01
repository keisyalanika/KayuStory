import { Link } from "@tanstack/react-router";
import { BarChart3, Package, Palette, Hammer, Truck, DollarSign, LogOut } from "lucide-react";
import type { AdminModule, AdminState } from "./useAdminState";

export function AdminSidebar({ admin }: { admin: AdminState }) {
  const { currentUser, activeModule, setActiveModule, orders, handleLogout } = admin;

  return (
    <aside className="hidden w-64 shrink-0 flex-col bg-sidebar p-5 text-sidebar-foreground md:flex">
      <Link to="/" className="flex flex-col gap-1.5 group" title="Kembali ke Beranda">
        <div className="rounded-xl bg-card/95 p-2 shadow-xs border border-sidebar-border/40 inline-flex items-center justify-center">
          <img
            src="/kayu-story-logo.png"
            alt="Kayu Story"
            className="h-8 w-auto object-contain transition group-hover:scale-105"
          />
        </div>
        <div className="text-[10px] text-sidebar-primary uppercase font-bold tracking-wider px-1">
          Sistem Manajemen Toko
        </div>
      </Link>

      {/* Navigation Modules */}
      <nav className="mt-2.5 space-y-1.5 flex-1">
        {[
          { id: "overview", label: "Dashboard Penjualan", icon: BarChart3 },
          { id: "orders", label: "Manajemen Pesanan", icon: Package },
          { id: "design", label: "Studio Desain Grafis", icon: Palette },
          { id: "production", label: "Workshop Produksi", icon: Hammer },
          { id: "shipping", label: "Pengiriman & Resi", icon: Truck },
          { id: "finance", label: "Laporan Keuangan", icon: DollarSign },
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => setActiveModule(m.id as AdminModule)}
            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
              activeModule === m.id
                ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-xs"
                : "text-sidebar-foreground/80 hover:bg-sidebar-accent"
            }`}
          >
            <m.icon className="size-4" />
            <span>{m.label}</span>
          </button>
        ))}
      </nav>

      {/* Integration Status Footer */}
      <div className="mt-auto space-y-3 pt-4 border-t border-sidebar-border text-xs">
        <div className="rounded-xl bg-sidebar-accent p-3 space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between font-bold text-sidebar-primary">
            <span>Status Integrasi:</span>
            <span className="size-2 rounded-full bg-accent animate-pulse" />
          </div>
          <div className="flex items-center justify-between text-sidebar-foreground/80">
            <span>Google Sheets:</span>
            <span className="text-accent font-semibold">Tersinkron</span>
          </div>
          <div className="flex items-center justify-between text-sidebar-foreground/80">
            <span>Google Drive:</span>
            <span className="text-accent font-semibold">Aktif</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-sidebar-foreground">
              {currentUser?.name || "Admin Operasional"}
            </span>
            <span className="text-[10px] text-sidebar-foreground/60">Staff Toko</span>
          </div>

          <button
            onClick={handleLogout}
            title="Keluar dari Panel Admin"
            className="flex size-8 items-center justify-center rounded-lg bg-sidebar-accent text-sidebar-foreground/80 hover:bg-destructive/20 hover:text-destructive transition"
          >
            <LogOut className="size-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
