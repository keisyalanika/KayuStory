import { rupiah } from "@/shared/ksg";
import { statusTones } from "../statusTones";
import type { AdminState } from "../useAdminState";

export function OverviewModule({ admin }: { admin: AdminState }) {
  const { setActiveModule, orders, setStatusFilter, statusList, totalOmset } = admin;

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="text-xs font-bold uppercase text-muted-foreground">Total Pesanan</div>
          <div className="mt-1 font-display text-2xl font-bold">{orders.length}</div>
          <div className="text-[11px] text-muted-foreground mt-0.5">
            {orders.filter((o) => o.status === "Menunggu Bayar").length} menunggu bayar
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="text-xs font-bold uppercase text-muted-foreground">
            Total Omset Penjualan
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-primary">
            {rupiah(totalOmset)}
          </div>
          <div className="text-[11px] text-muted-foreground mt-0.5">
            Tersinkron ke Google Sheets
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="text-xs font-bold uppercase text-muted-foreground">
            Antrean Desain Grafis
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-purple-700">
            {orders.filter((o) => ["Lunas", "Desain", "Revisi Diminta"].includes(o.status)).length}
          </div>
          <div className="text-[11px] text-muted-foreground mt-0.5">
            Perlu upload / revisi draft
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="text-xs font-bold uppercase text-muted-foreground">
            Antrean Workshop Produksi
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-amber-700">
            {
              orders.filter((o) => ["Desain Disetujui", "Produksi", "Packing"].includes(o.status))
                .length
            }
          </div>
          <div className="text-[11px] text-muted-foreground mt-0.5">Siap ukir laser & packing</div>
        </div>
      </div>

      {/* Order Flow Funnel */}
      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
        <h3 className="font-display text-base font-bold">Status Alur Pemesanan Aktif</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Klik status untuk membuka daftar pesanan terkait:
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {statusList.map((s) => {
            const count = orders.filter((o) => o.status === s).length;
            return (
              <button
                key={s}
                onClick={() => {
                  setStatusFilter(s);
                  setActiveModule("orders");
                }}
                className="flex items-center justify-between rounded-xl border border-border bg-secondary/30 p-3 text-left transition hover:bg-secondary"
              >
                <span className="text-xs font-bold text-foreground">{s}</span>
                <span className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
