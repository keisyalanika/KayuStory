import { RotateCcw, Check, Upload, CheckCircle2 } from "lucide-react";

import { rupiah } from "@/shared/ksg";
import type { TokoReadyState } from "../useTokoState";

export function StepCustomize({ toko }: { toko: TokoReadyState }) {
  const {
    config,
    selectedProduct,
    selectedMoment,
    customText,
    setCustomText,
    productionSpeed,
    grafirOption,
    setGrafirOption,
    uploadedPhotos,
    activePreviewIndex,
    setActivePreviewIndex,
    includeCard,
    setIncludeCard,
    cardMsg,
    setCardMsg,
    isPremium,
    grafirCost,
    handleMultiplePhotosSelect,
    handleSinglePhotoSelect,
  } = toko;

  const speedOption =
    config.productionSpeeds.find((option) => option.id === productionSpeed) ??
    config.productionSpeeds[0];
  const grafirLabel =
    config.grafirOptions.find((option) => option.id === grafirOption)?.label ?? "";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold">Kustomisasi Tulisan & 16 Foto</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Spinning box memuat 16 foto kenangan yang akan dicetak presisi dan dirakit berputar di
            dalam box.
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1 text-xs font-semibold text-primary border border-border/60">
          <Check className="size-3.5 text-accent" /> 16/16 Slot Foto Terisi
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          {/* Multi-Photo 16 Slot Uploader */}
          <div className="rounded-3xl border border-border bg-card p-5 space-y-4 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-foreground block">
                  Unggah 16 Foto Kenangan
                </label>
                <span className="text-[11px] text-muted-foreground">
                  Pilih 16 foto sekaligus dari galeri atau klik per slot foto di bawah
                </span>
              </div>

              {/* Upload all 16 at once */}
              <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-xs hover:opacity-95 transition">
                <Upload className="size-3.5" />
                <span>Pilih 16 Foto Sekaligus</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleMultiplePhotosSelect}
                  className="hidden"
                />
              </label>
            </div>

            {/* 8-Photo Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {uploadedPhotos.map((photo, idx) => (
                <div
                  key={idx}
                  onClick={() => setActivePreviewIndex(idx)}
                  className={`group relative aspect-square rounded-2xl overflow-hidden border-2 cursor-pointer transition ${
                    activePreviewIndex === idx
                      ? "border-primary ring-2 ring-primary/30 scale-[1.02] shadow-md"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <img src={photo} alt={`Foto ${idx + 1}`} className="h-full w-full object-cover" />
                  <div className="absolute top-1.5 left-1.5 flex items-center justify-center size-5 rounded-full bg-black/80 text-[10px] font-bold text-white shadow-xs">
                    {idx + 1}
                  </div>
                  {idx === 0 && (
                    <span className="absolute bottom-1 left-1 right-1 rounded bg-black/75 px-1 py-0.5 text-[8px] font-bold text-white text-center truncate">
                      Foto Depan
                    </span>
                  )}
                  {/* Slot Hover Overlay for Change */}
                  <label
                    onClick={(e) => e.stopPropagation()}
                    className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white text-[10px] font-bold transition cursor-pointer p-1 text-center"
                  >
                    <Upload className="size-4 mb-1" />
                    <span>Ganti Foto #{idx + 1}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleSinglePhotoSelect(idx, e)}
                      className="hidden"
                    />
                  </label>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-muted/40 p-3 text-[11px] text-muted-foreground flex items-center gap-2">
              <RotateCcw className="size-3.5 text-primary shrink-0" />
              <span>
                <b>Urutan Foto:</b> Foto #1 adalah foto depan. Putar tuas box untuk melihat foto #2
                hingga #16 berputar secara berurutan.
              </span>
            </div>
          </div>

          {/* Custom Text Engraving (Optional, Premium Only) */}
          {isPremium ? (
            <div className="rounded-3xl border border-border bg-card p-5 space-y-3 shadow-soft">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={grafirOption === "grafir"}
                  onChange={(e) => setGrafirOption(e.target.checked ? "grafir" : "tanpa")}
                  className="mt-0.5 size-4 accent-primary rounded"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Teks Ukiran Grafir Laser
                    </span>
                    <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">
                      {rupiah(grafirCost)}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Centang jika ingin menambahkan ukiran laser. Jika tidak dicentang, box dibuat
                    polos tanpa biaya tambahan.
                  </p>
                </div>
              </label>

              {grafirOption === "grafir" ? (
                <>
                  <div className="flex items-center justify-end">
                    <span className="text-[11px] text-muted-foreground">
                      {customText.length}/35 Karakter
                    </span>
                  </div>
                  <input
                    type="text"
                    maxLength={35}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="Cth: us ♡ thank you, 2025"
                    className="input text-sm"
                  />
                  <p className="text-[11px] text-muted-foreground">
                    Teks akan diukir laser presisi di atas tutup kayu solid. Anda dapat me-review
                    draft ukirannya sebelum box mulai dipotong.
                  </p>
                </>
              ) : (
                <p className="rounded-xl bg-muted/40 px-3 py-2 text-[11px] text-muted-foreground">
                  Tanpa grafir: tutup box dibuat polos alami (+Rp0).
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-border bg-muted/30 p-5 space-y-2 shadow-soft">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-accent" />
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Spinning Box Lite (Estetik Polos)
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Tutup box akan dibuat polos alami tanpa ukiran teks. Anda dapat langsung memeriksa
                dan mengatur 16 foto kenangan yang akan berputar di dalam box.
              </p>
            </div>
          )}

          {/* Greeting Card with Wax Seal */}
          <div className="rounded-3xl border border-border bg-card p-5 space-y-3 shadow-soft">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeCard}
                onChange={(e) => setIncludeCard(e.target.checked)}
                className="size-4 accent-primary rounded"
              />
              <div className="flex-1">
                <span className="text-xs font-bold">Kartu Ucapan Berstempel Lilin Wax</span>
                <span className="ml-2 rounded bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">
                  +Rp10.000
                </span>
                <p className="text-[11px] text-muted-foreground">
                  Kertas linen tebal dengan amplop segel lilin wax stempel eksklusif Kayu Story
                </p>
              </div>
            </label>

            {includeCard && (
              <textarea
                value={cardMsg}
                onChange={(e) => setCardMsg(e.target.value)}
                placeholder="Tuliskan isi pesan ucapan kado di sini..."
                className="input min-h-20 text-xs"
              />
            )}
          </div>
        </div>

        {/* Right Preview Column */}
        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-card p-5 shadow-soft space-y-3 lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-muted-foreground">
                Pratinjau Foto #{activePreviewIndex + 1}
              </span>
              <span className="text-[10px] rounded-full bg-secondary px-2 py-0.5 font-bold text-primary">
                {selectedProduct.name}
              </span>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-border shadow-soft bg-black aspect-square flex items-center justify-center">
              <img
                src={uploadedPhotos[activePreviewIndex] || "/spinning-box-pine-premium.jpg"}
                alt="Pratinjau"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
                  {selectedMoment} · Foto #{activePreviewIndex + 1}
                </span>
                <div className="font-display text-xl font-bold mt-1">
                  {isPremium && grafirCost > 0
                    ? `"${customText || "Teks Ukiran Kamu"}"`
                    : (config.grafirOptions.find((option) => option.id === "tanpa")?.label ?? "")}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] opacity-90 mt-1">
                  <span>{selectedProduct.name}</span>
                  <span>·</span>
                  <span
                    className={
                      speedOption && speedOption.cost > 0 ? "text-amber-300 font-bold" : ""
                    }
                  >
                    {speedOption?.label ?? ""}
                  </span>
                </div>
              </div>
            </div>

            {/* Selector Dots / Mini Buttons (16 Slots) */}
            <div className="grid grid-cols-8 gap-1.5 pt-1">
              {uploadedPhotos.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActivePreviewIndex(i)}
                  className={`size-7 rounded-lg text-[10px] font-bold transition flex items-center justify-center ${
                    activePreviewIndex === i
                      ? "bg-wood text-primary-foreground shadow-xs ring-2 ring-wood/40 font-black"
                      : "bg-muted text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
