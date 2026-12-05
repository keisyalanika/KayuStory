import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";

import type { Review } from "@/types/review";

export function ReviewsSection({ reviews }: { reviews: Review[] }) {
  return (
    <section
      id="testimoni"
      className="space-y-8 border-t border-border bg-secondary/30 py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Ulasan Pembeli
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Kata Mereka yang Telah Memesan
            </h2>
          </div>

          <Link
            href="/toko"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted"
          >
            Lihat Semua Ulasan di Toko
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        {reviews.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground">
            Belum ada ulasan.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {reviews.slice(0, 4).map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between space-y-2.5 rounded-3xl border border-border bg-card p-5 shadow-soft"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: Math.min(review.rating, 5) }).map(
                      (_, index) => (
                        <Star
                          key={index}
                          className="size-3.5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ),
                    )}
                  </div>
                  <div className="inline-block rounded-full border border-border/60 bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-primary">
                    {review.productName}
                  </div>
                  <p className="text-xs italic leading-relaxed text-foreground/80">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="border-t border-border/60 pt-2.5">
                  <div className="text-xs font-bold text-foreground">
                    {review.userName}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    {review.date}
                    {review.verifiedBuyer ? " · Pembeli Terverifikasi" : ""}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
