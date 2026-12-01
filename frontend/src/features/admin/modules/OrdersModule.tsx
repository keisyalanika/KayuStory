import { Search } from "lucide-react";
import { rupiah, type Status } from "@/shared/ksg";
import { statusTones } from "../statusTones";
import type { AdminState } from "../useAdminState";

export function OrdersModule({ admin }: { admin: AdminState }) {
  const {
    orders,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    setSelectedOrderId,
    statusList,
  } = admin;

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-base font-bold">Semua Pesanan Masuk</h3>
          <p className="text-xs text-muted-foreground">
            Data transaksi otomatis tersinkron ke Google Sheets & folder Drive
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 size-3.5 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kode atau nama..."
              className="input pl-8 py-1.5 text-xs w-48"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as Status | "Semua")}
            className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold"
          >
            <option value="Semua">Semua Status ({orders.length})</option>
            {statusList.map((s) => (
              <option key={s} value={s}>
                {s} ({orders.filter((o) => o.status === s).length})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto text-xs">
        <table className="w-full text-left">
          <thead className="bg-muted text-[11px] uppercase text-muted-foreground font-semibold">
            <tr>
              <th className="p-3">Kode KSG</th>
              <th className="p-3">Pelanggan</th>
              <th className="p-3">Kado & Teks Ukiran</th>
              <th className="p-3">Total Biaya</th>
              <th className="p-3">Status</th>
              <th className="p-3">No. Resi</th>
              <th className="p-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {orders
              .filter(
                (o) =>
                  (statusFilter === "Semua" || o.status === statusFilter) &&
                  (o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    o.name.toLowerCase().includes(searchQuery.toLowerCase())),
              )
              .map((o) => (
                <tr key={o.id} className="hover:bg-muted/40 transition">
                  <td className="p-3 font-bold">{o.id}</td>
                  <td className="p-3">
                    <div className="font-semibold">{o.name}</div>
                    <div className="text-[11px] text-muted-foreground">{o.phone}</div>
                  </td>
                  <td className="p-3">
                    <div className="font-semibold flex items-center gap-1.5">
                      <span>{o.product}</span>
                      {o.productionSpeedCost && o.productionSpeedCost > 0 ? (
                        <span className="rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 px-1.5 py-0.2 text-[9px] font-bold">
                          ⚡ Express
                        </span>
                      ) : null}
                    </div>
                    <div className="text-[11px] text-primary truncate max-w-[180px]">
                      {o.customText || o.grafirOption || "Tanpa Grafir"}
                    </div>
                  </td>
                  <td className="p-3 font-semibold">{rupiah(o.total)}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusTones[o.status]}`}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="p-3 font-mono">
                    {o.resi ? (
                      <span className="font-bold text-accent">{o.resi}</span>
                    ) : (
                      <span className="text-muted-foreground text-[11px]">Belum terbit</span>
                    )}
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => setSelectedOrderId(o.id)}
                      className="rounded-lg bg-secondary px-3 py-1 font-semibold text-primary hover:bg-muted"
                    >
                      Detail →
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
