import type { Metadata } from "next";
import Link from "next/link";

import { KpiCard } from "@/app/admin/_components/kpi-card";
import { orderStatuses } from "@/lib/config/admin";
import { rupiah } from "@/lib/utils";
import { adminService } from "@/server/services/admin-service";

export const metadata: Metadata = {
  title: "Dashboard Penjualan",
};

export default async function AdminOverviewPage() {
  const { metrics } = await adminService.getOverview();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Total Pesanan"
          value={metrics.totalOrders}
          hint={`${metrics.pendingPayment} menunggu bayar`}
        />
        <KpiCard
          label="Total Omset Penjualan"
          value={rupiah(metrics.totalRevenue)}
          hint={`${metrics.paidOrders} transaksi lunas`}
          valueClassName="text-primary"
        />
        <KpiCard
          label="Menunggu Review Pelanggan"
          value={metrics.reviewQueue}
          hint="Menunggu persetujuan / revisi"
          valueClassName="text-purple-700"
        />
        <KpiCard
          label="Antrean Dikerjakan"
          value={metrics.workingQueue}
          hint="Desain & produksi berjalan"
          valueClassName="text-amber-700"
        />
      </div>

      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
        <h2 className="font-display text-base font-bold">
          Status Alur Pemesanan Aktif
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Klik status untuk membuka daftar pesanan terkait:
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {orderStatuses.map((status) => (
            <Link
              key={status}
              href={`/admin/orders?status=${encodeURIComponent(status)}`}
              className="flex items-center justify-between rounded-xl border border-border bg-secondary/30 p-3 text-left transition hover:bg-secondary"
            >
              <span className="text-xs font-bold text-foreground">{status}</span>
              <span className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {metrics.statusCounts[status] ?? 0}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          label="Ongkir Terkumpul"
          value={rupiah(metrics.totalShipping)}
          hint="Dari pesanan lunas"
        />
        <KpiCard
          label="Estimasi HPP Kayu"
          value={rupiah(metrics.totalHpp)}
          hint={`${metrics.paidOrders} unit × Rp55.000`}
        />
        <KpiCard
          label="Laba Bersih Estimasi"
          value={rupiah(metrics.netProfit)}
          hint="Omset − HPP − ongkir"
          valueClassName="text-primary"
        />
      </div>
    </div>
  );
}
