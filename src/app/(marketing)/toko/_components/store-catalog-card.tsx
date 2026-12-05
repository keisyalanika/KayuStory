/* eslint-disable @next/next/no-img-element */
"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { rupiah } from "@/lib/utils";
import type { Product } from "@/types/product";

export function StoreCatalogCard({ product }: { product: Product }) {
  const colorLabel =
    product.colors.length > 0
      ? `${product.colors.length} pilihan warna`
      : "Tanpa varian warna";

  return (
    <Link
      href={`/toko/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition hover:-translate-y-1 hover:border-primary/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-black/5">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h2 className="font-display text-lg font-bold text-foreground">
          {product.name}
        </h2>

        <div className="flex items-baseline gap-2">
          <span className="font-display text-xl font-bold text-primary">
            {rupiah(product.price)}
          </span>
          {product.normalPrice > product.price ? (
            <span className="text-xs text-muted-foreground line-through">
              {rupiah(product.normalPrice)}
            </span>
          ) : null}
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <span className="text-[11px] font-semibold text-muted-foreground">
          {colorLabel}
        </span>

        <span className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-wood px-4 py-2.5 text-xs font-bold text-primary-foreground shadow-xs transition group-hover:opacity-95">
          Pilih &amp; Pesan
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
