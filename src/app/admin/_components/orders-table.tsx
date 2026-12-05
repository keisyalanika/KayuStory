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
    <div className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-bold">
            Semua Pesanan Masuk
          </h2>
          <p className="text-xs text-muted-foreground">
            Data transaksi tersinkron dengan database MySQL Kayu Story.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              className="absolute left-3 top-2.5 size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari kode atau nama..."
              className="input w-48 py-1.5 pl-8 text-xs"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold"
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

      <div className="overflow-x-auto text-xs">
        <table className="w-full text-left">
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
            {filteredOrders.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="p-8 text-center text-muted-foreground"
                >
                  Tidak ada pesanan yang cocok dengan filter.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="transition hover:bg-muted/40"
                >
                  <td className="p-3 font-bold">{order.id}</td>
                  <td className="p-3">
                    <div className="font-semibold">{order.customerName}</div>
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
                      {order.customText || order.grafirOption || "Tanpa Grafir"}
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
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
