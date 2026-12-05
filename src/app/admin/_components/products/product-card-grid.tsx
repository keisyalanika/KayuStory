/* eslint-disable @next/next/no-img-element */
"use client";

import { Pencil, Sparkles, Trash2 } from "lucide-react";

import { formatDate, rupiah } from "@/lib/utils";
import type { AdminProduct } from "@/types/product";

export function ProductCardGrid({
  products,
  onEdit,
  onDelete,
}: {
  products: AdminProduct[];
  onEdit: (product: AdminProduct) => void;
  onDelete: (product: AdminProduct) => void;
}) {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center text-sm text-muted-foreground">
        Tidak ada produk yang cocok dengan pencarian.
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <article
          key={product.id}
          className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition hover:-translate-y-0.5 hover:border-primary/40"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-black/5">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-[11px] text-muted-foreground">
                Tanpa gambar
              </div>
            )}

            <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
              {product.tag ? (
                <span className="rounded-full border border-border/80 bg-card/95 px-2.5 py-0.5 text-[10px] font-bold shadow-xs">
                  {product.tag}
                </span>
              ) : null}
              {product.badge ? (
                <span className="rounded-full bg-sidebar px-2.5 py-0.5 text-[10px] font-bold text-sidebar-foreground shadow-xs">
                  {product.badge}
                </span>
              ) : null}
            </div>

            <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              #{product.id}
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-3 p-5">
            <div>
              <h3 className="font-display text-base font-bold text-foreground">
                {product.name || "Tanpa Nama"}
              </h3>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {product.material || "Material belum diisi"}
              </p>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-bold text-primary">
                {rupiah(product.price)}
              </span>
              {product.normalPrice > product.price ? (
                <span className="text-[11px] text-muted-foreground line-through">
                  {rupiah(product.normalPrice)}
                </span>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="size-3 rounded-full border border-border"
                  style={{ backgroundColor: product.colors[0]?.hex ?? "#D8CBB8" }}
                />
                {product.colors.length} warna
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="size-3 text-primary" aria-hidden="true" />
                {product.features.length} fitur
              </span>
              <span>
                {product.updatedAt ? formatDate(product.updatedAt) : "-"}
              </span>
            </div>

            {product.colors.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {product.colors.map((color) => (
                  <span
                    key={color.id}
                    title={color.label}
                    className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-secondary/40 px-2 py-0.5 text-[10px] font-semibold"
                  >
                    <span
                      className="size-2.5 rounded-full border border-border/60"
                      style={{ backgroundColor: color.hex }}
                    />
                    {color.label}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          <div className="mt-auto flex items-center gap-2 border-t border-border/60 p-4">
            <button
              type="button"
              onClick={() => onEdit(product)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-secondary px-3 py-2 text-xs font-bold text-primary transition hover:bg-muted"
            >
              <Pencil className="size-3.5" aria-hidden="true" />
              Edit Produk
            </button>
            <button
              type="button"
              onClick={() => onDelete(product)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-destructive/10 px-3 py-2 text-xs font-bold text-destructive transition hover:bg-destructive/20"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
              Hapus
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
