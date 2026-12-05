/* eslint-disable @next/next/no-img-element */
"use client";

import { Pencil, Trash2 } from "lucide-react";

import { formatDate, rupiah } from "@/lib/utils";
import type { AdminProduct } from "@/types/product";

export function ProductsTable({
  products,
  onEdit,
  onDelete,
}: {
  products: AdminProduct[];
  onEdit: (product: AdminProduct) => void;
  onDelete: (product: AdminProduct) => void;
}) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-soft">
      <table className="w-full min-w-[900px] text-left text-xs">
        <thead className="bg-muted text-[11px] font-semibold uppercase text-muted-foreground">
          <tr>
            <th className="p-3">Produk</th>
            <th className="p-3">ID</th>
            <th className="p-3">Harga</th>
            <th className="p-3">Material</th>
            <th className="p-3">Varian Warna</th>
            <th className="p-3">Fitur</th>
            <th className="p-3">Diperbarui</th>
            <th className="p-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {products.length === 0 ? (
            <tr>
              <td colSpan={8} className="p-10 text-center text-muted-foreground">
                Tidak ada produk yang cocok dengan pencarian.
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id} className="transition hover:bg-muted/40">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-border bg-black/5">
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-bold text-foreground">
                        {product.name || "Tanpa Nama"}
                      </div>
                      <div className="truncate text-[11px] text-muted-foreground">
                        {[product.tag, product.badge]
                          .filter(Boolean)
                          .join(" · ") || "-"}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-3 font-mono font-semibold">#{product.id}</td>
                <td className="p-3">
                  <div className="font-semibold text-primary">
                    {rupiah(product.price)}
                  </div>
                  {product.normalPrice > product.price ? (
                    <div className="text-[10px] text-muted-foreground line-through">
                      {rupiah(product.normalPrice)}
                    </div>
                  ) : null}
                </td>
                <td className="p-3 text-muted-foreground">
                  {product.material || "-"}
                </td>
                <td className="p-3">
                  {product.colors.length === 0 ? (
                    <span className="text-[11px] text-muted-foreground">-</span>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <div className="flex -space-x-1">
                        {product.colors.slice(0, 4).map((color) => (
                          <span
                            key={color.id}
                            title={color.name}
                            className="size-4 rounded-full border border-white ring-1 ring-border"
                            style={{ backgroundColor: color.hex }}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-muted-foreground">
                        {product.colors.length}
                      </span>
                    </div>
                  )}
                </td>
                <td className="p-3 text-muted-foreground">
                  {product.features.length}
                </td>
                <td className="p-3 text-[11px] text-muted-foreground">
                  {product.updatedAt ? formatDate(product.updatedAt) : "-"}
                </td>
                <td className="p-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEdit(product)}
                      className="inline-flex items-center gap-1 rounded-lg bg-secondary px-2.5 py-1 font-semibold text-primary transition hover:bg-muted"
                    >
                      <Pencil className="size-3" aria-hidden="true" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(product)}
                      className="inline-flex items-center gap-1 rounded-lg bg-destructive/10 px-2.5 py-1 font-semibold text-destructive transition hover:bg-destructive/20"
                    >
                      <Trash2 className="size-3" aria-hidden="true" />
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
