"use client";

import { Loader2, Trash2 } from "lucide-react";

import { Dialog } from "@/components/ui/dialog";
import { useAdminProductActions } from "@/hooks/use-admin-product-actions";
import type { AdminProduct } from "@/types/product";

export function ProductDeleteDialog({
  product,
  onClose,
}: {
  product: AdminProduct;
  onClose: () => void;
}) {
  const { deleteProduct } = useAdminProductActions();

  return (
    <Dialog
      open
      onClose={onClose}
      title="Hapus produk?"
      description="Tindakan ini tidak bisa dibatalkan."
      size="sm"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={deleteProduct.isPending}
            className="rounded-full border border-border px-4 py-2 text-xs font-semibold transition hover:bg-muted disabled:opacity-60"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() =>
              deleteProduct.mutate(
                { id: product.id },
                { onSuccess: onClose },
              )
            }
            disabled={deleteProduct.isPending}
            className="inline-flex items-center gap-1.5 rounded-full bg-destructive px-4 py-2 text-xs font-bold text-destructive-foreground transition hover:opacity-90 disabled:opacity-60"
          >
            {deleteProduct.isPending ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Trash2 className="size-3.5" aria-hidden="true" />
            )}
            {deleteProduct.isPending ? "Menghapus…" : "Hapus Produk"}
          </button>
        </>
      }
    >
      <div className="space-y-3 text-sm">
        <p className="text-muted-foreground">
          Produk{" "}
          <span className="font-bold text-foreground">
            {product.name || `#${product.id}`}
          </span>{" "}
          akan dihapus permanen dari katalog.
        </p>
        <div className="rounded-xl border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
          Riwayat pesanan dan ulasan yang memakai produk ini tidak ikut
          terhapus. Relasi produk pada pesanan lama akan dikosongkan otomatis.
        </div>
      </div>
    </Dialog>
  );
}
