"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, Images } from "lucide-react";
import { useState } from "react";

import { OrderPhotoUploader } from "@/components/shared/order-photo-uploader";
import { useOrderDraft } from "@/hooks/use-order-draft";
import { isPremiumProduct } from "@/lib/checkout";
import { siteConfig } from "@/lib/config/site";
import { rupiah } from "@/lib/utils";
import type { Product } from "@/types/product";

export function StoreStepCustomize({
  product,
  onBack,
  onNext,
}: {
  product: Product;
  onBack: () => void;
  onNext: () => void;
}) {
  const draft = useOrderDraft((state) => state.draft);
  const setDraft = useOrderDraft((state) => state.setDraft);
  const [error, setError] = useState<string | null>(null);
  const premium = isPremiumProduct(product);
  const grafirActive = premium && draft.grafirOption === "grafir";

  const handleNext = () => {
    if (draft.photos.length < siteConfig.minOrderPhotos) {
      setError(
        `Minimal upload ${siteConfig.minOrderPhotos} foto kenangan sebelum lanjut.`,
      );
      return;
    }

    setError(null);
    onNext();
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          Langkah 1 dari 3
        </div>
        <h2 className="font-display text-2xl font-bold">
          Kustomisasi Tulisan &amp; Foto
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Minimal {siteConfig.minOrderPhotos} foto, maksimal 16 foto kenangan
          yang dicetak presisi dan dirakit berputar di dalam box.
        </p>
      </div>

      <div className="space-y-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
        <OrderPhotoUploader
          value={draft.photos}
          onChange={(photos) => setDraft({ photos })}
        />
        <div className="flex items-start gap-2 rounded-2xl bg-muted/40 p-3 text-[11px] text-muted-foreground">
          <Images
            className="mt-0.5 size-3.5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <span>
            <b>Urutan Foto:</b> foto #1 adalah tampilan depan. Minimal{" "}
            {siteConfig.minOrderPhotos} foto; slot kosong dibiarkan.
          </span>
        </div>
        {error ? (
          <p className="rounded-xl bg-destructive/10 px-3 py-2 text-[10px] font-semibold text-destructive">
            {error}
          </p>
        ) : null}
      </div>

      {premium ? (
        <div className="space-y-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={grafirActive}
              onChange={(event) =>
                setDraft({
                  grafirOption: event.target.checked ? "grafir" : "tanpa",
                })
              }
              className="mt-0.5 size-4 rounded accent-primary"
            />
            <span className="flex-1">
              <span className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider">
                  Teks Ukiran Grafir Laser
                </span>
                <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">
                  {rupiah(50000)}
                </span>
              </span>
              <span className="mt-0.5 block text-[11px] text-muted-foreground">
                Ukiran laser presisi di tutup kayu solid. Bisa direview sebelum
                produksi.
              </span>
            </span>
          </label>

          {grafirActive ? (
            <>
              <div className="flex items-center justify-end">
                <span className="text-[10px] text-muted-foreground">
                  {draft.customText.length}/35 karakter
                </span>
              </div>
              <input
                value={draft.customText}
                onChange={(event) =>
                  setDraft({ customText: event.target.value.slice(0, 35) })
                }
                maxLength={35}
                placeholder="Cth: us ♡ thank you, 2025"
                className="input text-sm"
              />
            </>
          ) : (
            <p className="rounded-xl bg-muted/40 px-3 py-2 text-[11px] text-muted-foreground">
              Tanpa grafir: tutup box dibuat polos alami (+Rp0).
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-2 rounded-3xl border border-dashed border-border bg-muted/30 p-5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="size-4 text-accent" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              {product.name} · Polos Alami
            </span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Tutup box dibuat polos tanpa ukiran teks. Kamu tetap bisa mengatur
            foto-foto yang berputar di dalam box.
          </p>
        </div>
      )}

      <div className="space-y-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={draft.includeCard}
            onChange={(event) =>
              setDraft({ includeCard: event.target.checked })
            }
            className="mt-0.5 size-4 rounded accent-primary"
          />
          <span className="flex-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold">
                Kartu Ucapan Berstempel Lilin Wax
              </span>
              <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">
                +{rupiah(10000)}
              </span>
            </span>
            <span className="mt-0.5 block text-[11px] text-muted-foreground">
              Kertas linen tebal dengan amplop segel lilin wax Kayu Story.
            </span>
          </span>
        </label>

        {draft.includeCard ? (
          <textarea
            value={draft.cardMessage}
            onChange={(event) =>
              setDraft({ cardMessage: event.target.value })
            }
            rows={3}
            maxLength={500}
            placeholder="Tuliskan isi pesan ucapan kado..."
            className="input min-h-20 text-xs"
          />
        ) : null}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-semibold transition hover:bg-muted"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Katalog
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95"
        >
          Lanjut ke Pengiriman
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
