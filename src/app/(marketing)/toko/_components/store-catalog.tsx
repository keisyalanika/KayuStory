"use client";

import { ArrowRight, Package, ShoppingBag } from "lucide-react";
import Link from "next/link";

import { StoreCatalogCard } from "@/app/(marketing)/toko/_components/store-catalog-card";
import { useHydrateOrderStores } from "@/hooks/use-hydrate-order-stores";
import { useOrderDraft } from "@/hooks/use-order-draft";
import { useOrderHistory } from "@/hooks/use-order-history";
import type { Product } from "@/types/product";

export function StoreCatalog({ products }: { products: Product[] }) {
  useHydrateOrderStores();
  const draft = useOrderDraft((state) => state.draft);
  const historyCount = useOrderHistory((state) => state.items.length);

  const draftProduct = draft.productId
    ? products.find((product) => product.id === draft.productId) ?? null
    : null;
  const hasDraft =
    draftProduct &&
    (draft.step > 0 ||
      draft.photos.length > 0 ||
      Boolean(draft.pendingOrder));
  const draftLabel = draft.pendingOrder
    ? `Lanjutkan pembayaran ${draft.pendingOrder.code}`
    : draftProduct
      ? `Lanjutkan draft ${draftProduct.name}`
      : "";

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Katalog
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">
            Pilih Spinning Box Kamu
          </h1>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-muted-foreground">
            Kado foto kayu putar dengan lampu LED hangat. Tanpa login, draft
            pesanan tersimpan otomatis di perangkat ini.
          </p>
        </div>

        <Link
          href="/toko/pesanan"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground shadow-xs transition hover:bg-muted"
        >
          <ShoppingBag className="size-3.5 text-primary" aria-hidden="true" />
          Pesanan Saya
          {historyCount > 0 ? (
            <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
              {historyCount}
            </span>
          ) : null}
        </Link>
      </div>

      {hasDraft && draftProduct ? (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/25 bg-primary/5 px-4 py-3">
          <div className="flex items-center gap-2 text-xs text-foreground">
            <Package className="size-4 text-primary" aria-hidden="true" />
            <span>
              <b>{draftLabel}</b>
            </span>
          </div>
          <Link
            href={`/toko/${draftProduct.id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-1.5 text-[11px] font-bold text-primary-foreground shadow-xs transition hover:opacity-95"
          >
            Lanjutkan
            <ArrowRight className="size-3" aria-hidden="true" />
          </Link>
        </div>
      ) : null}

      {products.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center">
          <Package className="mx-auto size-10 text-muted-foreground/40" />
          <h2 className="mt-3 font-display text-lg font-bold">
            Katalog Belum Tersedia
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Produk sedang disiapkan. Silakan kembali lagi nanti.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {products.map((product) => (
            <StoreCatalogCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <p className="mt-8 text-center text-[11px] text-muted-foreground">
        Gratis cetak &amp; pasang hingga 16 foto · Pembayaran aman via Midtrans
      </p>
    </div>
  );
}
