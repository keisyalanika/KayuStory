/* eslint-disable @next/next/no-img-element */
"use client";

import {
  ChevronDown,
  Eraser,
  Loader2,
  Package,
  Search,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { OrderStatusBadge } from "@/components/shared/order-status-badge";
import { useHydrateOrderStores } from "@/hooks/use-hydrate-order-stores";
import {
  useOrderHistory,
  useOrderHistoryStatus,
} from "@/hooks/use-order-history";
import { useOrderDraft } from "@/hooks/use-order-draft";
import { useCheckout } from "@/hooks/use-checkout";
import { cn, formatDate, rupiah } from "@/lib/utils";

type HistoryFilter =
  | "Semua"
  | "Menunggu Bayar"
  | "Diproses"
  | "Dikirim"
  | "Selesai";

const filterStatuses: Record<HistoryFilter, string[]> = {
  Semua: [],
  "Menunggu Bayar": ["Menunggu Bayar"],
  Diproses: [
    "Lunas",
    "Desain",
    "Review Draft",
    "Revisi Diminta",
    "Desain Disetujui",
    "Produksi",
  ],
  Dikirim: ["Dikirim"],
  Selesai: ["Diterima"],
};

export function StoreHistory() {
  useHydrateOrderStores();
  const router = useRouter();
  const { items, ordersByCode, isLoading } = useOrderHistoryStatus();
  const removeItem = useOrderHistory((state) => state.removeItem);
  const clear = useOrderHistory((state) => state.clear);
  const draft = useOrderDraft((state) => state.draft);
  const setDraft = useOrderDraft((state) => state.setDraft);
  const { deleteOrder } = useCheckout();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<HistoryFilter>("Semua");
  const [expandedCode, setExpandedCode] = useState<string | null>(null);

  const handleDeleteOrder = (
    code: string,
    savedPhone?: string,
  ) => {
    const phone =
      savedPhone ||
      (draft.pendingOrder?.code === code ? draft.shipping.phone : "") ||
      window.prompt(
        "Masukkan nomor WhatsApp yang dipakai saat memesan untuk menghapus pesanan:",
      );

    if (!phone) {
      return;
    }

    if (
      !window.confirm(
        `Hapus pesanan ${code}? Tindakan ini tidak bisa dibatalkan.`,
      )
    ) {
      return;
    }

    deleteOrder.mutate(
      { code, phone },
      {
        onSuccess: () => {
          removeItem(code);

          if (draft.pendingOrder?.code === code) {
            setDraft({ pendingOrder: null });
          }
        },
        onError: (deleteError) => window.alert(deleteError.message),
      },
    );
  };

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items.filter((item) => {
      const order = ordersByCode.get(item.code);
      const statuses = filterStatuses[filter];

      if (statuses.length > 0 && order && !statuses.includes(order.status)) {
        return false;
      }

      if (query.length === 0) {
        return true;
      }

      return [
        item.code,
        item.productName,
        order?.productName,
        order?.resi,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [items, ordersByCode, search, filter]);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md space-y-4 rounded-3xl border border-border bg-card p-10 text-center shadow-soft">
        <Package className="mx-auto size-12 text-muted-foreground/40" />
        <h2 className="font-display text-xl font-bold">Belum Ada Pesanan</h2>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Riwayat pesanan kamu akan tersimpan otomatis di perangkat ini setelah
          checkout, tanpa perlu login.
        </p>
        <button
          type="button"
          onClick={() => router.push("/toko")}
          className="inline-flex items-center gap-2 rounded-full bg-wood px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95"
        >
          <ShoppingBag className="size-3.5" aria-hidden="true" />
          Pesan Kado Sekarang
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold">Pesanan Saya</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {items.length} pesanan tersimpan di perangkat ini. Status diambil
            langsung dari database.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isLoading ? (
            <Loader2 className="size-4 animate-spin text-muted-foreground" />
          ) : null}
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  "Bersihkan semua riwayat pesanan di perangkat ini? Pesanan di database tidak terhapus.",
                )
              ) {
                clear();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[11px] font-semibold text-muted-foreground transition hover:bg-muted"
          >
            <Eraser className="size-3" aria-hidden="true" />
            Bersihkan riwayat
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-3 shadow-xs">
        <div className="relative min-w-[200px] flex-1">
          <Search
            className="absolute left-3 top-2.5 size-3.5 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari kode, produk, atau resi..."
            className="input w-full py-1.5 pl-8 text-xs"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(filterStatuses) as HistoryFilter[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-full px-3 py-1 text-[11px] font-bold transition",
                filter === item
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
          Tidak ada pesanan yang cocok dengan filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const order = ordersByCode.get(item.code);
            const expanded = expandedCode === item.code;
            const photo = order?.photoUrl || "/catalog-kayu-story.jpg";
            const status = order?.status ?? "Menunggu sinkronisasi";

            return (
              <article
                key={item.code}
                className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft"
              >
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-border bg-black/5">
                    <img
                      src={photo}
                      alt={order?.productName ?? item.productName}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold">
                        {item.code}
                      </span>
                      <OrderStatusBadge status={status} />
                    </div>
                    <div className="text-xs font-semibold">
                      {order?.productName ?? item.productName}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                      <span>
                        {order?.orderedAt ||
                          formatDate(item.createdAt)}
                      </span>
                      <span>
                        Total {rupiah(order?.total ?? item.total)}
                      </span>
                      {order?.courier ? (
                        <span className="inline-flex items-center gap-1">
                          <Truck className="size-3" aria-hidden="true" />
                          {order.courier}
                          {order.resi ? ` · ${order.resi}` : ""}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => router.push(`/pesanan/${item.code}`)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[11px] font-bold text-primary-foreground transition hover:opacity-95"
                    >
                      Detail
                    </button>
                    {order ? (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCode(expanded ? null : item.code)
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[11px] font-semibold transition hover:bg-muted"
                      >
                        {expanded ? "Tutup" : "Lacak"}
                        <ChevronDown
                          className={cn(
                            "size-3 transition",
                            expanded && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    ) : null}
                    {order &&
                    (status === "Menunggu Bayar" ||
                      status === "Kedaluwarsa") ? (
                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteOrder(item.code, item.phone)
                        }
                        disabled={deleteOrder.isPending}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[11px] font-semibold text-destructive transition hover:bg-destructive/10 disabled:opacity-60"
                      >
                        <Trash2 className="size-3" aria-hidden="true" />
                        Batalkan
                      </button>
                    ) : null}
                  </div>
                </div>

                {expanded && order ? (
                  <div className="border-t border-border bg-muted/20 p-4">
                    <div className="mb-3 grid gap-2 text-[11px] sm:grid-cols-2">
                      <div className="flex justify-between gap-3">
                        <span className="text-muted-foreground">Pembayaran</span>
                        <span className="font-semibold text-foreground">
                          {order.paymentMethod || "-"}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-muted-foreground">Resi</span>
                        <span className="font-mono font-semibold text-foreground">
                          {order.resi || "Belum tersedia"}
                        </span>
                      </div>
                    </div>

                    <div className="relative ml-2 space-y-0 border-l-2 border-border">
                      {order.logs.map((log, index) => (
                        <div
                          key={`${log.time}-${index}`}
                          className="relative pb-3 pl-5 last:pb-0"
                        >
                          <span className="absolute -left-1.5 top-1 size-2.5 rounded-full bg-primary ring-2 ring-card" />
                          <div className="text-[10px] font-bold">{log.time}</div>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">
                            {log.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
