import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock } from "lucide-react";
import { rupiah, type KSGProduct } from "@/shared/ksg";

export function ProductCollectionSection({
  products: productList,
  promoExpiry,
}: {
  products: KSGProduct[];
  promoExpiry: string;
}) {
  return (
    <section id="koleksi" className="border-t border-border bg-secondary/30 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Katalog Produk
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Pilihan Koleksi Spinning Box
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Tersedia 2 pilihan varian dengan spesifikasi material kayu dan kapasitas yang dirancang
            khusus.
          </p>

          <div className="pt-1 inline-flex items-center gap-2 rounded-full bg-card border border-border px-4 py-1.5 text-xs font-semibold text-foreground shadow-xs">
            <Clock className="size-3.5 text-primary" />
            <span>
              Harga promo berlaku hingga <b>{promoExpiry}</b>
            </span>
          </div>
        </div>

        {/* 2 Main Product Cards */}
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {productList.length === 0 && (
            <p className="md:col-span-2 rounded-2xl border border-dashed border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground">
              Memuat katalog produk...
            </p>
          )}
          {productList.map((p) => (
            <div
              key={p.id}
              className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft flex flex-col justify-between transition hover:-translate-y-1 hover:border-primary/50"
            >
              <div>
                <div className="aspect-[4/3] bg-black/5 overflow-hidden relative">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="h-full w-full object-cover transition duration-300 hover:scale-103"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-card/95 border border-border/80 px-3 py-1 text-xs font-semibold shadow-xs">
                    {p.tag}
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
                        {p.name}
                      </h3>
                      <span className="text-[11px] text-muted-foreground">{p.material}</span>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-display text-2xl font-bold text-primary">
                        {rupiah(p.price)}
                      </div>
                      <div className="text-xs text-muted-foreground line-through">
                        {rupiah(p.normalPrice)}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>

                  <div className="space-y-1.5 pt-2.5 border-t border-border text-xs text-foreground/80">
                    {p.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Check className="size-3.5 text-accent shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <Link
                  to="/toko"
                  className="w-full rounded-2xl bg-wood py-2.5 text-center text-xs font-bold text-primary-foreground shadow-xs flex items-center justify-center gap-2 hover:opacity-95 transition"
                >
                  <span>Pesan {p.name}</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
