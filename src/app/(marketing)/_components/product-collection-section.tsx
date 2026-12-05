import { ArrowRight, Check, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/lib/config/site";
import { rupiah } from "@/lib/utils";
import type { Product } from "@/types/product";

export function ProductCollectionSection({
  products,
}: {
  products: Product[];
}) {
  return (
    <section
      id="koleksi"
      className="border-t border-border bg-secondary/30 py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-6">
        <div className="mx-auto max-w-xl space-y-2 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Katalog Produk
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Pilihan Koleksi Spinning Box
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Tersedia 2 pilihan varian dengan spesifikasi material kayu dan
            kapasitas yang dirancang khusus.
          </p>

          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-foreground shadow-xs">
            <Clock className="size-3.5 text-primary" aria-hidden="true" />
            <span>
              Harga promo berlaku hingga{" "}
              <b>{siteConfig.promoExpiry}</b>
            </span>
          </div>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {products.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground md:col-span-2">
              Katalog produk belum tersedia.
            </p>
          ) : (
            products.map((product) => (
              <article
                key={product.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition hover:-translate-y-1 hover:border-primary/50"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-black/5">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover transition duration-300 hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-border/80 bg-card/95 px-3 py-1 text-xs font-semibold shadow-xs">
                      {product.tag}
                    </span>
                  </div>

                  <div className="space-y-3 p-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg font-bold text-foreground sm:text-xl">
                          {product.name}
                        </h3>
                        <span className="text-[11px] text-muted-foreground">
                          {product.material}
                        </span>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-display text-2xl font-bold text-primary">
                          {rupiah(product.price)}
                        </div>
                        <div className="text-xs text-muted-foreground line-through">
                          {rupiah(product.normalPrice)}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>

                    <div className="space-y-1.5 border-t border-border pt-2.5 text-xs text-foreground/80">
                      {product.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <Check
                            className="size-3.5 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    href={`/toko/${product.id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-wood py-2.5 text-center text-xs font-bold text-primary-foreground shadow-xs transition hover:opacity-95"
                  >
                    <span>Pesan {product.name}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
