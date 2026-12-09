"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from "lucide-react";
import { useState } from "react";

import { EngravingEditor } from "@/components/shared/engraving/engraving-editor";
import { OrderPhotoUploader } from "@/components/shared/order-photo-uploader";
import { useOrderDraft } from "@/hooks/use-order-draft";
import { siteConfig } from "@/lib/config/site";
import {
  createDefaultEngraving,
  normalizeEngravingDesign,
} from "@/lib/engraving";
import { cn, rupiah } from "@/lib/utils";
import { engravingDesignSchema } from "@/lib/zod/engraving";

export function StoreStepCustomize({
  onBack,
  onNext,
}: {
  onBack: () => void;
  onNext: () => void;
}) {
  const draft = useOrderDraft((state) => state.draft);
  const setDraft = useOrderDraft((state) => state.setDraft);
  const [error, setError] = useState<string | null>(null);
  const grafirActive = draft.grafirOption === "grafir";

  const handleNext = () => {
    if (draft.photos.length < siteConfig.minOrderPhotos) {
      setError(
        `Minimal upload ${siteConfig.minOrderPhotos} foto kenangan sebelum lanjut.`,
      );
      return;
    }

    if (grafirActive) {
      const normalized = normalizeEngravingDesign(draft.engraving);
      const parsed = engravingDesignSchema.safeParse(normalized);

      if (!parsed.success) {
        setError(
          parsed.error.issues[0]?.message ??
            "Lengkapi desain ukiran sebelum lanjut.",
        );
        return;
      }

      setDraft({ engraving: parsed.data });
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
          Atur foto dan ukiran agar kado ini benar-benar mewakili ceritamu.
        </p>
      </div>

      <div className="space-y-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
        <OrderPhotoUploader
          value={draft.photos}
          onChange={(photos) => setDraft({ photos })}
        />
        {error ? (
          <p className="rounded-xl bg-destructive/10 px-3 py-2 text-[10px] font-semibold text-destructive">
            {error}
          </p>
        ) : null}
      </div>

      <div className="space-y-4 rounded-3xl border border-border bg-card p-5 shadow-soft">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={grafirActive}
            onChange={(event) => {
              const checked = event.target.checked;

              setDraft({
                grafirOption: checked ? "grafir" : "tanpa",
                engraving: checked
                  ? draft.engraving ?? createDefaultEngraving()
                  : draft.engraving,
              });
            }}
            className="mt-0.5 size-4 rounded accent-primary"
          />
          <span className="flex-1">
            <span className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider">
                Ukiran Grafir Laser
              </span>
              <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">
                +{rupiah(50000)}
              </span>
            </span>
            <span className="mt-0.5 block text-[11px] text-muted-foreground">
              Ukiran laser presisi di tutup kayu solid. Pilih teks multi-baris
              atau upload gambar desain sendiri.
            </span>
          </span>
        </label>

        {grafirActive ? (
          <EngravingEditor
            value={draft.engraving}
            onChange={(engraving) => setDraft({ engraving })}
          />
        ) : (
          <p className="rounded-xl bg-muted/40 px-3 py-2 text-[11px] text-muted-foreground">
            Tanpa grafir: tutup box dibuat polos alami (+Rp0).
          </p>
        )}
      </div>

      <div className="space-y-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider">
            Preview Produk
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Apakah kamu ingin mendapatkan preview produk terlebih dahulu
            sebelum produk difinalisasi?
          </p>
        </div>

        <div className="space-y-2">
          <label
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3.5 transition",
              draft.isNeedPreview
                ? "border-primary bg-primary/5"
                : "border-border hover:bg-muted/40",
            )}
          >
            <input
              type="radio"
              name="is-need-preview"
              checked={draft.isNeedPreview}
              onChange={() => setDraft({ isNeedPreview: true })}
              className="sr-only"
            />
            <CheckCircle2
              className={cn(
                "mt-0.5 size-5 shrink-0",
                draft.isNeedPreview
                  ? "text-primary"
                  : "text-muted-foreground/40",
              )}
              aria-hidden="true"
            />
            <span>
              <span className="block text-xs font-bold">
                Ya, saya ingin melihat preview dan memberikan revisi jika
                diperlukan.
              </span>
              <span className="mt-0.5 block text-[10px] text-muted-foreground">
                Pesanan masuk tahap review terlebih dahulu sebelum produksi.
              </span>
            </span>
          </label>

          <label
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3.5 transition",
              !draft.isNeedPreview
                ? "border-primary bg-primary/5"
                : "border-border hover:bg-muted/40",
            )}
          >
            <input
              type="radio"
              name="is-need-preview"
              checked={!draft.isNeedPreview}
              onChange={() => setDraft({ isNeedPreview: false })}
              className="sr-only"
            />
            <Circle
              className={cn(
                "mt-0.5 size-5 shrink-0",
                !draft.isNeedPreview
                  ? "text-primary"
                  : "text-muted-foreground/40",
              )}
              aria-hidden="true"
            />
            <span>
              <span className="block text-xs font-bold">
                Tidak, langsung finalisasi produk.
              </span>
              <span className="mt-0.5 block text-[10px] text-muted-foreground">
                Pesanan langsung diproses tanpa tahap review preview.
              </span>
            </span>
          </label>
        </div>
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
