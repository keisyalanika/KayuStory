import { Check, Star } from "lucide-react";
import { rupiah } from "@/shared/ksg";
import type { TokoReadyState } from "./useTokoState";

export function TokoModals({ toko }: { toko: TokoReadyState }) {
  const {
    config,
    productList,
    customText,
    paymentMethod,
    showLineupModal,
    setShowLineupModal,
    proofOrder,
    setProofOrder,
    payOrder,
    setPayOrder,
    zoomPhotoUrl,
    setZoomPhotoUrl,
    showRevisionModal,
    setShowRevisionModal,
    revisionNote,
    setRevisionNote,
    showReviewModal,
    setShowReviewModal,
    reviewRating,
    setReviewRating,
    reviewComment,
    setReviewComment,
    reviewProduct,
    setReviewProduct,
    handleConfirmPayment,
    handleApproveDraft,
    handleSubmitRevision,
    handleCreateReview,
  } = toko;

  return (
    <>
      {/* MODAL 1: REVIEW DRAFT DESAIN DIGITAL */}
      {proofOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 overflow-y-auto"
          onClick={() => setProofOrder(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-card p-6 sm:p-7 shadow-2xl border border-border space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase text-muted-foreground">
                  Draft Ukiran Digital #{proofOrder.id}
                </span>
                <h3 className="font-display text-xl font-bold">
                  Review Pratinjau Desain Ukiran Kayu
                </h3>
              </div>
              <button
                onClick={() => setProofOrder(null)}
                className="flex size-7 items-center justify-center rounded-full hover:bg-muted font-bold"
              >
                ✕
              </button>
            </div>

            {/* High Quality Design Mockup Display */}
            <div className="overflow-hidden rounded-2xl border border-border shadow-soft bg-black aspect-video relative flex items-center justify-center">
              <img
                src={proofOrder.draftUrl || proofOrder.photoUrl || "/spinning-box-pine-premium.jpg"}
                alt="Draft Desain"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-3 left-3 rounded-lg bg-card/90 px-3 py-1 text-xs font-bold shadow-xs">
                {proofOrder.product} · Mockup Ukir Laser Presisi
              </div>
            </div>

            <div className="rounded-2xl bg-muted/30 p-4 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Teks Grafir Ukiran:</span>
                <span className="font-bold text-primary">"{proofOrder.customText}"</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Model Box:</span>
                <span className="font-semibold">{proofOrder.product}</span>
              </div>
              {proofOrder.variantColor && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pilihan Warna:</span>
                  <span className="font-semibold">{proofOrder.variantColor}</span>
                </div>
              )}
            </div>

            {/* Actions for Design Proof Review */}
            <div className="space-y-3 pt-2 border-t border-border">
              <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900 border border-amber-200 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-200">
                <b>Perhatian Pembeli:</b> Silakan periksa ejaan kata dan posisi nama sebelum kado
                mulai dipotong dan diukir laser di workshop Kayu Story.
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => handleApproveDraft(proofOrder.id)}
                  className="rounded-2xl bg-accent p-3.5 text-center text-xs font-bold text-accent-foreground shadow-xs hover:opacity-95 transition"
                >
                  ✓ Setujui Desain & Mulai Produksi
                </button>
                <button
                  onClick={() => setShowRevisionModal(!showRevisionModal)}
                  className="rounded-2xl border border-border bg-card p-3.5 text-center text-xs font-bold hover:bg-muted transition"
                >
                  Minta Perubahan / Revisi
                </button>
              </div>

              {showRevisionModal && (
                <div className="rounded-2xl border border-border bg-card p-4 space-y-3 shadow-soft">
                  <label className="block text-xs font-bold">
                    Tuliskan catatan revisi untuk tim desainer:
                  </label>
                  <textarea
                    value={revisionNote}
                    onChange={(e) => setRevisionNote(e.target.value)}
                    placeholder="Cth: Tolong ukuran font diperbesar sedikit, posisi nama dibuat rata tengah."
                    className="input min-h-20 text-xs"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setShowRevisionModal(false)}
                      className="rounded-full border border-border px-4 py-1.5 text-xs font-semibold"
                    >
                      Batal
                    </button>
                    <button
                      onClick={() => handleSubmitRevision(proofOrder.id)}
                      disabled={!revisionNote.trim()}
                      className="rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground disabled:opacity-40"
                    >
                      Kirim Revisi ke Desainer
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: PEMBAYARAN INSTAN (QRIS / VA) */}
      {payOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          onClick={() => setPayOrder(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-card p-6 sm:p-7 shadow-2xl border border-border space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase text-muted-foreground">
                  Tagihan Pesanan #{payOrder.id}
                </span>
                <h3 className="font-display text-lg font-bold">
                  Pembayaran {payOrder.paymentMethod || config.paymentMethods[0] || "-"}
                </h3>
              </div>
              <button
                onClick={() => setPayOrder(null)}
                className="flex size-7 items-center justify-center rounded-full hover:bg-muted font-bold"
              >
                ✕
              </button>
            </div>

            <div className="rounded-2xl border border-border bg-muted/20 p-5 text-center space-y-3">
              <div className="mx-auto size-36 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-border flex items-center justify-center">
                <div className="grid size-30 grid-cols-8 gap-0.5">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <span
                      key={i}
                      className={`rounded-xs ${
                        (i * 13 + 7) % 3 === 0 || (i >= 0 && i < 3) || (i >= 5 && i < 8)
                          ? "bg-black"
                          : "bg-transparent"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-primary">
                  {rupiah(payOrder.total)}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {(payOrder.paymentMethod ?? "").includes("QRIS")
                    ? "Pindai kode QRIS menggunakan e-wallet atau mobile banking apa saja"
                    : `Transfer ke Virtual Account ${payOrder.paymentMethod}: 8809 1142 9901 2831`}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleConfirmPayment(payOrder.id)}
              className="w-full rounded-2xl bg-accent py-3.5 text-xs font-bold text-accent-foreground shadow-soft hover:opacity-95 transition flex items-center justify-center gap-2"
            >
              <Check className="size-4" />
              <span>Saya Sudah Membayar (Verifikasi Instan)</span>
            </button>
          </div>
        </div>
      )}

      {/* MODAL 3: ZOOM FOTO KENANGAN */}
      {zoomPhotoUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xs p-4"
          onClick={() => setZoomPhotoUrl(null)}
        >
          <div
            className="relative max-w-lg w-full rounded-3xl overflow-hidden bg-card border border-border shadow-2xl p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setZoomPhotoUrl(null)}
              className="absolute top-4 right-4 z-10 flex size-8 items-center justify-center rounded-full bg-black/60 text-white font-bold hover:bg-black/90"
            >
              ✕
            </button>
            <img
              src={zoomPhotoUrl}
              alt="Perbesar Foto"
              className="w-full h-auto rounded-2xl object-cover max-h-[75vh]"
            />
            <div className="p-3 text-center text-xs text-muted-foreground">
              Foto Kenangan yang Dirakit di dalam Spinning Box
            </div>
          </div>
        </div>
      )}

      {/* Review Form Modal */}
      {showReviewModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          onClick={() => setShowReviewModal(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-card p-6 sm:p-7 shadow-2xl border border-border space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="font-display text-lg font-bold">Tulis Ulasan Produk</h3>
                <p className="text-xs text-muted-foreground">
                  Bagikan kepuasanmu terhadap hasil kado Kayu Story
                </p>
              </div>
              <button
                onClick={() => setShowReviewModal(false)}
                className="flex size-7 items-center justify-center rounded-full hover:bg-muted font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateReview} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">
                  Produk yang Diulas:
                </label>
                <select
                  value={reviewProduct}
                  onChange={(e) => setReviewProduct(e.target.value)}
                  className="input text-xs font-semibold"
                >
                  {productList.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Star Rating Selector */}
              <div>
                <label className="block text-xs font-bold uppercase text-muted-foreground mb-1.5">
                  Beri Rating Bintang:
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-1 transition hover:scale-115 focus:outline-hidden"
                    >
                      <Star
                        className={`size-6 transition ${
                          star <= reviewRating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-transparent text-muted-foreground/30"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-bold text-primary">
                    {reviewRating === 5
                      ? "Sangat Puas! (5/5)"
                      : reviewRating === 4
                        ? "Bagus (4/5)"
                        : "Cukup (3/5)"}
                  </span>
                </div>
              </div>

              {/* Review Comment */}
              <div>
                <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">
                  Ceritakan Pengalamanmu:
                </label>
                <textarea
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Ceritakan tentang kualitas kayu, hasil ukiran laser, lampu LED, atau respon orang yang menerima kado ini..."
                  className="input min-h-24 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="rounded-full border border-border px-4 py-2 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={!reviewComment.trim()}
                  className="rounded-full bg-wood px-6 py-2 text-xs font-bold text-primary-foreground shadow-soft disabled:opacity-40"
                >
                  Kirim Ulasan Saya
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4 Variant Lineup Modal */}
      {showLineupModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          onClick={() => setShowLineupModal(false)}
        >
          <div
            className="w-full max-w-3xl rounded-3xl bg-card p-6 shadow-2xl border border-border space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="font-display text-lg font-bold">
                  Perbandingan 4 Varian Warna Spinning Box
                </h3>
                <p className="text-xs text-muted-foreground">
                  Foto asli studio: Pine Wood, Brown Oak, Frosty White Oak, Walnut Supreme
                </p>
              </div>
              <button
                onClick={() => setShowLineupModal(false)}
                className="flex size-7 items-center justify-center rounded-full hover:bg-muted font-bold"
              >
                ✕
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden border border-border">
              <img
                src="/spinning-box-lineup.jpg"
                alt="Perbandingan 4 Varian Warna Spinning Box"
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-center">
              <div className="rounded-xl bg-muted p-2.5">
                <div className="font-bold text-primary">Pine Wood</div>
                <div className="text-[10px] text-muted-foreground">100% Kayu Pinus Solid</div>
              </div>
              <div className="rounded-xl bg-muted p-2.5">
                <div className="font-bold">Brown Oak</div>
                <div className="text-[10px] text-muted-foreground">Serat Kayu Cokelat</div>
              </div>
              <div className="rounded-xl bg-muted p-2.5">
                <div className="font-bold">Frosty White Oak</div>
                <div className="text-[10px] text-muted-foreground">Putih Abu Minimalis</div>
              </div>
              <div className="rounded-xl bg-muted p-2.5">
                <div className="font-bold">Walnut Supreme</div>
                <div className="text-[10px] text-muted-foreground">Hitam Espresso Mewah</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
