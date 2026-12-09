"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { StatusBadge } from "@/app/admin/_components/status-badge";
import { orderStatuses } from "@/lib/config/admin";
import { rupiah } from "@/lib/utils";
import type { AdminOrder } from "@/types/admin";

export function OrdersTable({
  orders,
  initialStatus,
}: {
  orders: AdminOrder[];
  initialStatus?: string;
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(
    initialStatus && (orderStatuses as readonly string[]).includes(initialStatus)
      ? initialStatus
      : "Semua",
  );

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesStatus =
        statusFilter === "Semua" || order.status === statusFilter;

      if (!matchesStatus) {
        return false;
      }

      if (query.length === 0) {
        return true;
      }

      return [
        order.id,
        order.customerName,
        order.phone,
        order.productName,
        order.customText,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [orders, search, statusFilter]);

  return (
    <div className="space-y-4 rounded-2xl border border-border bg-card p-4 shadow-soft sm:rounded-3xl sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-base font-bold">
            Semua Pesanan Masuk
          </h2>
          <p className="text-xs text-muted-foreground">
            Data transaksi tersinkron dengan database PostgreSQL Kayu Story.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-64">
            <Search
              className="absolute left-3 top-2.5 size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari kode atau nama..."
              className="input w-full py-1.5 pl-8 text-xs"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="w-full rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold sm:w-auto"
          >
            <option value="Semua">Semua Status ({orders.length})</option>
            {orderStatuses.map((status) => (
              <option key={status} value={status}>
                {status} (
                {orders.filter((order) => order.status === status).length})
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-muted/20 p-8 text-center text-xs text-muted-foreground">
          Tidak ada pesanan yang cocok dengan filter.
        </div>
      ) : (
        <>
          <div className="space-y-3 md:hidden">
            {filteredOrders.map((order) => (
              <Link
                key={order.id}
                href={`/admin/orders/${order.id}`}
                className="block rounded-2xl border border-border bg-card p-4 shadow-xs transition active:bg-muted/50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-mono text-sm font-bold">
                      {order.id}
                    </div>
                    <div className="mt-0.5 truncate text-xs font-semibold">
                      {order.customerName}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {order.phone}
                    </div>
                  </div>
                  <StatusBadge status={order.status} />
                </div>

                <div className="mt-3 space-y-1.5 border-t border-border/60 pt-3 text-[11px]">
                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 text-muted-foreground">
                      Produk
                    </span>
                    <span className="text-right font-semibold">
                      {order.productName}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 text-muted-foreground">
                      Ukiran
                    </span>
                    <span className="truncate text-right text-primary">
                      {order.customText || order.grafirOption || "Tanpa Grafir"}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 text-muted-foreground">
                      Total
                    </span>
                    <span className="font-semibold">
                      {rupiah(order.total)}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="shrink-0 text-muted-foreground">
                      Resi
                    </span>
                    <span className="font-mono">
                      {order.resi || "Belum terbit"}
                    </span>
                  </div>
                </div>

                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                  Lihat Detail
                  <ArrowRight className="size-3" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          <div className="hidden overflow-x-auto text-xs md:block">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-muted text-[11px] font-semibold uppercase text-muted-foreground">
                <tr>
                  <th className="p-3">Kode KSG</th>
                  <th className="p-3">Pelanggan</th>
                  <th className="p-3">Kado &amp; Teks Ukiran</th>
                  <th className="p-3">Total Biaya</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">No. Resi</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="transition hover:bg-muted/40">
                    <td className="p-3 font-bold">{order.id}</td>
                    <td className="p-3">
                      <div className="font-semibold">
                        {order.customerName}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        {order.phone}
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-1.5 font-semibold">
                        <span>{order.productName}</span>
                        {order.productionSpeedCost > 0 ? (
                          <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[9px] font-bold text-amber-700">
                            ⚡ Express
                          </span>
                        ) : null}
                      </div>
                      <div className="max-w-[180px] truncate text-[11px] text-primary">
                        {order.customText ||
                          order.grafirOption ||
                          "Tanpa Grafir"}
                      </div>
                    </td>
                    <td className="p-3 font-semibold">
                      {rupiah(order.total)}
                    </td>
                    <td className="p-3">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="p-3 font-mono">
                      {order.resi ? (
                        <span className="font-bold text-accent">
                          {order.resi}
                        </span>
                      ) : (
                        <span className="text-[11px] text-muted-foreground">
                          Belum terbit
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-secondary px-3 py-1 font-semibold text-primary transition hover:bg-muted"
                      >
                        Detail
                        <ArrowRight className="size-3" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
