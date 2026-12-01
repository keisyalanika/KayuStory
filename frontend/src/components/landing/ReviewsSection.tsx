import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { type KSGReview } from "@/shared/ksg";

export function ReviewsSection({ reviews }: { reviews: KSGReview[] }) {
  return (
    <section
      id="testimoni"
      className="border-t border-border bg-secondary/30 py-12 md:py-16 space-y-8"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Ulasan Pembeli
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Kata Mereka yang Telah Memesan
            </h2>
          </div>

          <Link
            to="/toko"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold hover:bg-muted transition text-foreground"
          >
            Lihat Semua Ulasan di Toko →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {reviews.slice(0, 4).map((rev) => (
            <div
              key={rev.id}
              className="rounded-3xl border border-border bg-card p-5 shadow-soft space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, si) => (
                    <Star key={si} className="size-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="inline-block rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-primary border border-border/60">
                  {rev.productName}
                </div>
                <p className="text-xs text-foreground/80 leading-relaxed italic">"{rev.comment}"</p>
              </div>

              <div className="pt-2.5 border-t border-border/60">
                <div className="font-bold text-xs text-foreground">{rev.userName}</div>
                <div className="text-[10px] text-muted-foreground">
                  {rev.date} · Pembeli Terverifikasi
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
