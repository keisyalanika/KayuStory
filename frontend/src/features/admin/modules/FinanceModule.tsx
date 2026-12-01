import { rupiah } from "@/shared/ksg";
import { statusTones } from "../statusTones";
import type { AdminState } from "../useAdminState";

export function FinanceModule({ admin }: { admin: AdminState }) {
  const { paidOrders, totalOmset, totalHppKayu, totalOngkir, labaBersih } = admin;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-base font-bold">Laporan Keuangan & Mutasi</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Rekap omset penjualan, biaya bahan baku, ongkir ekspedisi, dan laba bersih.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="text-xs font-bold uppercase text-muted-foreground">
            Total Pemasukan (Omset)
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-accent">
            +{rupiah(totalOmset)}
          </div>
          <div className="text-[11px] text-muted-foreground mt-0.5">
            {paidOrders.length} transaksi pembayaran lunas
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="text-xs font-bold uppercase text-muted-foreground">
            Biaya Bahan Baku & Ongkir
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-destructive">
            -{rupiah(totalHppKayu + totalOngkir)}
          </div>
          <div className="text-[11px] text-muted-foreground mt-0.5">
            Kayu pinus solid, laser & kurir
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="text-xs font-bold uppercase text-muted-foreground">
            Laba Bersih Real-time
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-primary">
            {rupiah(labaBersih)}
          </div>
          <div className="text-[11px] text-muted-foreground mt-0.5">
            Tersinkron otomatis ke Google Sheets
          </div>
        </div>
      </div>
    </div>
  );
}
