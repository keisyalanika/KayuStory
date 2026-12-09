"use client";

import { Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { ProductCardGrid } from "@/app/admin/_components/products/product-card-grid";
import { ProductDeleteDialog } from "@/app/admin/_components/products/product-delete-dialog";
import { ProductFormDialog } from "@/app/admin/_components/products/product-form-dialog";
import { ProductViewToggle } from "@/app/admin/_components/products/product-view-toggle";
import { ProductsTable } from "@/app/admin/_components/products/products-table";
import { useAdminProductsView } from "@/hooks/use-admin-products-view";
import { useIsClient } from "@/hooks/use-is-client";
import type { AdminProduct } from "@/types/product";

type SortKey = "id" | "name" | "price-asc" | "price-desc" | "newest";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "id", label: "ID Produk" },
  { value: "name", label: "Nama A–Z" },
  { value: "price-asc", label: "Harga Terendah" },
  { value: "price-desc", label: "Harga Tertinggi" },
  { value: "newest", label: "Terbaru Diperbarui" },
];

export function ProductManager({ products }: { products: AdminProduct[] }) {
  const view = useAdminProductsView((state) => state.view);
  const setView = useAdminProductsView((state) => state.setView);
  const isClient = useIsClient();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("id");
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(
    null,
  );
  const [deleteTarget, setDeleteTarget] = useState<AdminProduct | null>(null);

  const displayView = isClient ? view : "table";

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = products.filter((product) => {
      if (query.length === 0) {
        return true;
      }

      return [
        product.name,
        product.titleFormatted,
        product.tag,
        product.badge,
        product.material,
        product.description,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });

    return [...result].sort((a, b) => {
      switch (sort) {
        case "name":
          return a.name.localeCompare(b.name, "id");
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "newest":
          return b.updatedAt.localeCompare(a.updatedAt);
        default:
          return a.id - b.id;
      }
    });
  }, [products, search, sort]);

  const totalColors = products.reduce(
    (total, product) => total + product.colors.length,
    0,
  );
  const totalFeatures = products.reduce(
    (total, product) => total + product.features.length,
    0,
  );

  const openCreate = () => {
    setEditingProduct(null);
    setFormOpen(true);
  };

  const openEdit = (product: AdminProduct) => {
    setEditingProduct(product);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-bold">Katalog Produk</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Kelola produk, harga, media, fitur, dan varian warna yang tampil di
            landing page serta toko.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ProductViewToggle view={displayView} onChange={setView} />
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-2 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            Tambah Produk
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-3xl border border-border bg-card p-4 shadow-soft">
        <div className="relative w-full flex-1 sm:min-w-[200px] sm:w-auto">
          <Search
            className="absolute left-3 top-2.5 size-3.5 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari nama, tag, material..."
            className="input w-full py-1.5 pl-8 text-xs"
          />
        </div>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value as SortKey)}
          className="w-full rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold sm:w-auto"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <div className="hidden items-center gap-3 text-[11px] text-muted-foreground sm:flex">
          <span>
            <b className="text-foreground">{products.length}</b> produk
          </span>
          <span>
            <b className="text-foreground">{totalColors}</b> warna
          </span>
          <span>
            <b className="text-foreground">{totalFeatures}</b> fitur
          </span>
        </div>
      </div>

      {displayView === "table" ? (
        <ProductsTable
          products={filteredProducts}
          onEdit={openEdit}
          onDelete={setDeleteTarget}
        />
      ) : (
        <ProductCardGrid
          products={filteredProducts}
          onEdit={openEdit}
          onDelete={setDeleteTarget}
        />
      )}

      {formOpen ? (
        <ProductFormDialog product={editingProduct} onClose={closeForm} />
      ) : null}

      {deleteTarget ? (
        <ProductDeleteDialog
          product={deleteTarget}
          onClose={() => setDeleteTarget(null)}
        />
      ) : null}
    </div>
  );
}
