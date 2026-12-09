"use client";

import { ShieldCheck } from "lucide-react";

import { CropPhotoButton } from "@/components/shared/crop-photo-button";
import { OrderPhotoCarousel } from "@/components/shared/order-photo-carousel";
import type { OrderDraft } from "@/hooks/use-order-draft";
import { useShippingRates } from "@/hooks/use-shipping-rates";
import { calculateTotals } from "@/lib/checkout";
import { rupiah } from "@/lib/utils";
import type { Product } from "@/types/product";

export function StoreSummary({
  product,
  draft,
  selectedColor,
  onChangePhotos,
}: {
  product: Product;
  draft: OrderDraft;
  selectedColor: string;
  onChangePhotos?: (photos: string[]) => void;
}) {
  const shippingRates = useShippingRates();
  const totals = calculateTotals(product, {
    productionSpeed: draft.productionSpeed,
    grafirOption: draft.grafirOption,
    courierId: draft.courierId,
    shipping: draft.shipping,
    shippingRates,
  });

  return (
    <aside className="space-y-4">
      <div className="rounded-3xl border border-border bg-card p-5 shadow-soft lg:sticky lg:top-24">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Foto Kado
          </span>
          {draft.photos.length > 0 ? (
            <span className="rounded-full bg-secondary px-2 py-0.5 text-[9px] font-bold text-primary">
              {draft.photos.length} foto
            </span>
          ) : null}
        </div>

        <OrderPhotoCarousel
          photos={draft.photos}
          fallback={product.imageUrl}
          alt={product.name}
          aspect="square"
          fit="cover"
          className="mb-4"
          cropAction={
            onChangePhotos
              ? (photo, index) => (
                  <CropPhotoButton
                    photo={photo}
                    title={`Atur Posisi Foto ${index + 1}`}
                    onSave={(url) =>
                      onChangePhotos(
                        draft.photos.map((item, itemIndex) =>
                          itemIndex === index ? url : item,
                        ),
                      )
                    }
                  />
                )
              : undefined
          }
        />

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
            <span className="font-semibold">{totals.grafir.label}</span>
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
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Biaya Asuransi Packaging
              </span>
              <span className="font-semibold">
                {rupiah(totals.insuranceCost)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Ongkir ({totals.courier.name})
              </span>
              <span className="font-semibold">
                {totals.shippingQuote
                  ? rupiah(totals.ongkir)
                  : "Pilih wilayah"}
              </span>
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
          <div>• Charger Type-C &amp; 3 tone LED</div>
          <div>• Gratis cetak &amp; pasang foto</div>
          <div>• Review draft sebelum produksi</div>
        </div>
      </div>
    </aside>
  );
}
