/* eslint-disable @next/next/no-img-element */
"use client";

import { ShieldCheck } from "lucide-react";

import type { OrderDraft } from "@/hooks/use-order-draft";
import { calculateTotals } from "@/lib/checkout";
import { rupiah } from "@/lib/utils";
import type { Product } from "@/types/product";

export function StoreSummary({
  product,
  draft,
  selectedColor,
}: {
  product: Product;
  draft: OrderDraft;
  selectedColor: string;
}) {
  const totals = calculateTotals(product, {
    productionSpeed: draft.productionSpeed,
    grafirOption: draft.grafirOption,
    includeCard: draft.includeCard,
    courierId: draft.courierId,
  });
  const previewPhoto = draft.photos[0] || product.imageUrl;

  return (
    <aside className="space-y-4">
      <div className="rounded-3xl border border-border bg-card p-5 shadow-soft lg:sticky lg:top-24">
        <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-black/5">
          {previewPhoto ? (
            <img
              src={previewPhoto}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : null}
          <span className="absolute left-2 top-2 rounded-full bg-card/95 px-2.5 py-0.5 text-[10px] font-bold shadow-xs">
            {product.name}
          </span>
          {draft.photos.length > 0 ? (
            <span className="absolute bottom-2 right-2 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-bold text-white">
              {draft.photos.length} foto dipilih
            </span>
          ) : null}
        </div>

        <h3 className="font-display text-base font-bold">Ringkasan Kado</h3>

        <div className="mt-3 space-y-2 border-t border-border pt-3 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Model</span>
            <span className="font-semibold">{product.name}</span>
          </div>
          {product.colors.length > 0 ? (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Warna</span>
              <span className="font-semibold">{selectedColor}</span>
            </div>
          ) : null}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Momen</span>
            <span className="font-semibold">{draft.moment || "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Pengerjaan</span>
            <span className="font-semibold">{totals.speed.label}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Grafir</span>
            <span className="font-semibold">
              {totals.premium ? totals.grafir.label : "Tanpa Grafir (Lite)"}
            </span>
          </div>

          <div className="mt-2 space-y-1.5 border-t border-border/60 pt-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Harga box</span>
              <span className="font-semibold">{rupiah(totals.subtotal)}</span>
            </div>
            {totals.speedCost > 0 ? (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Layanan express</span>
                <span className="font-semibold text-primary">
                  +{rupiah(totals.speedCost)}
                </span>
              </div>
            ) : null}
            {totals.grafirCost > 0 ? (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Grafir laser</span>
                <span className="font-semibold text-primary">
                  +{rupiah(totals.grafirCost)}
                </span>
              </div>
            ) : null}
            {totals.cardCost > 0 ? (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Kartu wax</span>
                <span className="font-semibold">
                  +{rupiah(totals.cardCost)}
                </span>
              </div>
            ) : null}
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Ongkir ({totals.courier.name})
              </span>
              <span className="font-semibold">{rupiah(totals.ongkir)}</span>
            </div>
          </div>

          <div className="flex items-baseline justify-between border-t border-border pt-3">
            <span className="text-sm font-bold">Total</span>
            <span className="font-display text-lg font-bold text-primary">
              {rupiah(totals.total)}
            </span>
          </div>
        </div>

        <div className="mt-5 space-y-1.5 rounded-2xl border border-border/60 bg-secondary/50 p-4 text-[11px] text-muted-foreground">
          <div className="flex items-center gap-1.5 font-bold text-foreground">
            <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
            Jaminan Kayu Story
          </div>
          <div>• 100% kayu solid / HPL presisi</div>
          <div>• Charger Type-C &amp; lampu LED</div>
          <div>• Gratis cetak &amp; pasang foto</div>
          <div>• Review draft sebelum produksi</div>
        </div>
      </div>
    </aside>
  );
}
