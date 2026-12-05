import type { Metadata } from "next";

import { KpiCard } from "@/app/admin/_components/kpi-card";
import { rupiah } from "@/lib/utils";
import { adminService } from "@/server/services/admin-service";

export const metadata: Metadata = {
  title: "Laporan Keuangan",
};

export default async function AdminFinancePage() {
  const { metrics } = await adminService.getOverview();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-base font-bold">
          Laporan Keuangan &amp; Mutasi
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Rekap omset penjualan, biaya bahan baku, ongkir ekspedisi, dan laba
          bersih.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          label="Total Pemasukan (Omset)"
          value={rupiah(metrics.totalRevenue)}
          hint={`${metrics.paidOrders} transaksi pembayaran lunas`}
          valueClassName="text-accent"
        />
        <KpiCard
          label="Biaya Bahan Baku & Ongkir"
          value={rupiah(metrics.totalHpp + metrics.totalShipping)}
          hint="Kayu pinus solid, laser & kurir"
          valueClassName="text-destructive"
        />
        <KpiCard
          label="Laba Bersih Real-time"
          value={rupiah(metrics.netProfit)}
          hint="Omset − HPP − ongkir"
          valueClassName="text-primary"
        />
      </div>

      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
        <h3 className="font-display text-base font-bold">
          Rincian Perhitungan
        </h3>
        <dl className="mt-4 divide-y divide-border text-sm">
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-muted-foreground">
              Omset pesanan lunas ({metrics.paidOrders} transaksi)
            </dt>
            <dd className="font-semibold text-accent">
              +{rupiah(metrics.totalRevenue)}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-muted-foreground">
              Estimasi HPP kayu ({metrics.paidOrders} × Rp55.000)
            </dt>
            <dd className="font-semibold text-destructive">
              −{rupiah(metrics.totalHpp)}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-muted-foreground">Ongkir terkumpul</dt>
            <dd className="font-semibold text-destructive">
              −{rupiah(metrics.totalShipping)}
            </dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="font-bold text-foreground">Laba bersih estimasi</dt>
            <dd className="font-display text-lg font-bold text-primary">
              {rupiah(metrics.netProfit)}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
