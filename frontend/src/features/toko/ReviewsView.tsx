import { Star, CheckCircle2, ShieldCheck } from "lucide-react";
import type { TokoReadyState } from "./useTokoState";

export function ReviewsView({ toko }: { toko: TokoReadyState }) {
  const {
    reviews,
    productList,
    setShowReviewModal,
    setReviewOrderId,
    setReviewProduct,
    reviewFilter,
    setReviewFilter,
  } = toko;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Ulasan & Testimoni Pembeli</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Lihat pengalaman nyata pelanggan sebelum memesan kado kayu kustom.
          </p>
        </div>

        <button
          onClick={() => {
            setReviewOrderId("");
            setReviewProduct(productList[0]?.name ?? "");
            setShowReviewModal(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-wood px-5 py-2 text-xs font-bold text-primary-foreground shadow-xs hover:opacity-95"
        >
          <Star className="size-3.5 fill-amber-300 text-amber-300" />
          <span>+ Tulis Ulasan Pembeli</span>
        </button>
      </div>

      {/* Rating Summary Header */}
      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft grid gap-6 sm:grid-cols-3 items-center">
        <div className="text-center sm:text-left space-y-1">
          <div className="font-display text-5xl font-bold text-primary">5.0</div>
          <div className="flex items-center gap-0.5 justify-center sm:justify-start">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="size-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <div className="text-xs text-muted-foreground">
            Berdasarkan {reviews.length} ulasan terverifikasi
          </div>
        </div>

        <div className="sm:col-span-2 space-y-2 border-t sm:border-t-0 sm:border-l border-border sm:pl-6 pt-4 sm:pt-0 text-xs">
          <div className="font-bold text-foreground flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-accent" /> 100% Pembeli Puas dengan Hasil Ukir
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Semua kado dikerjakan dengan bahan kayu solid alami, dilengkapi lampu LED warm
            aesthetic, dan dikemas aman dengan bubble wrap tebal.
          </p>
        </div>
      </div>

      {/* Filter by Product */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-muted-foreground">Filter Produk:</span>
        {["Semua", "Spinning Box Premium", "Spinning Box Lite"].map((cat) => (
          <button
            key={cat}
            onClick={() => setReviewFilter(cat)}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
              reviewFilter === cat
                ? "bg-wood text-primary-foreground shadow-xs"
                : "bg-muted text-muted-foreground hover:bg-secondary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Reviews Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {reviews
          .filter((r) => reviewFilter === "Semua" || r.productName === reviewFilter)
          .map((rev) => (
            <div
              key={rev.id}
              className="rounded-3xl border border-border bg-card p-6 shadow-soft space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-full bg-secondary font-bold text-primary text-xs">
                      {rev.userName.charAt(0)}
                    </span>
                    <div>
                      <div className="font-bold text-xs">{rev.userName}</div>
                      <div className="flex items-center gap-1 text-[10px] text-accent font-semibold">
                        <CheckCircle2 className="size-3" /> Pembeli Terverifikasi
                      </div>
                    </div>
                  </div>

                  <div className="text-right space-y-1">
                    <div className="flex items-center gap-0.5 justify-end">
                      {Array.from({ length: rev.rating }).map((_, si) => (
                        <Star key={si} className="size-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] text-muted-foreground">{rev.date}</span>
                  </div>
                </div>

                <div className="inline-block rounded-md bg-secondary/60 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                  Produk: {rev.productName}
                </div>

                <p className="text-xs text-foreground/85 leading-relaxed italic">"{rev.comment}"</p>
              </div>

              {rev.photoUrl && (
                <div className="pt-2 border-t border-border/60">
                  <div className="flex items-center gap-3">
                    <div className="size-16 rounded-xl overflow-hidden bg-black/5 shrink-0 border border-border">
                      <img
                        src={rev.photoUrl}
                        alt="Foto Ulasan"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="text-[11px] text-muted-foreground">
                      Foto asli kado yang diterima pembeli
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
