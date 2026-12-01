import { RotateCcw } from "lucide-react";
import type { AdminModule, AdminState } from "./useAdminState";

export function AdminTopbar({ admin }: { admin: AdminState }) {
  const { activeModule, setActiveModule, orders, handleReloadData } = admin;

  return (
    <>
      {/* Top Header */}
      <header className="flex items-center justify-between border-b border-border bg-card px-6 py-4">
        <div>
          <h1 className="font-display text-xl font-bold capitalize">
            {activeModule === "overview"
              ? "Dashboard Penjualan & Alur Kerja"
              : activeModule === "orders"
                ? "Semua Pesanan Kado Kayu"
                : activeModule === "design"
                  ? "Studio Desain Grafis (Draft & Revisi)"
                  : activeModule === "production"
                    ? "Workshop Produksi & Pengemasan"
                    : activeModule === "shipping"
                      ? "Pengiriman & Ekspedisi Kurir"
                      : "Laporan Keuangan & Arus Kas"}
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Portal operasional internal Kayu Story Gift
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleReloadData}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:bg-muted"
          >
            <RotateCcw className="size-3" /> Muat Ulang Data
          </button>
        </div>
      </header>

      {/* Mobile Tabs */}
      <div className="flex gap-2 overflow-x-auto border-b border-border bg-card px-4 py-2 md:hidden">
        {[
          { id: "overview", label: "Dashboard" },
          { id: "orders", label: "Pesanan" },
          { id: "design", label: "Desain" },
          { id: "production", label: "Produksi" },
          { id: "shipping", label: "Pengiriman" },
          { id: "finance", label: "Keuangan" },
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => setActiveModule(m.id as AdminModule)}
            className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${
              activeModule === m.id
                ? "bg-wood text-primary-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </>
  );
}
