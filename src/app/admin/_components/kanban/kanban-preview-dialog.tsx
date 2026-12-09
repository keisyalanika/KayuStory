"use client";

import { Loader2, Video } from "lucide-react";
import { useState } from "react";

import { Dialog } from "@/components/ui/dialog";
import { useAdminOrderActions } from "@/hooks/use-admin-order-actions";
import type { AdminOrder } from "@/types/admin";

function isGoogleDriveUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      ["drive.google.com", "docs.google.com"].includes(url.hostname)
    );
  } catch {
    return false;
  }
}

export function KanbanPreviewDialog({
  order,
  onClose,
  onSaved,
}: {
  order: AdminOrder;
  onClose: () => void;
  onSaved: (previewVideoUrl: string) => void;
}) {
  const { moveOrder } = useAdminOrderActions();
  const [url, setUrl] = useState(order.previewVideoUrl);
  const [error, setError] = useState<string | null>(null);
  const isReviewStage =
    order.status === "Review Draft" || order.status === "Revisi Diminta";

  const handleSave = () => {
    const value = url.trim();

    if (!isGoogleDriveUrl(value)) {
      setError(
        "Masukkan link Google Drive yang valid (drive.google.com atau docs.google.com).",
      );
      return;
    }

    setError(null);

    moveOrder.mutate(
      {
        orderId: order.id,
        targetColumn: "review",
        previewVideoUrl: value,
      },
      {
        onSuccess: () => {
          onSaved(value);
          onClose();
        },
        onError: (mutationError) => setError(mutationError.message),
      },
    );
  };

  return (
    <Dialog
      open
      onClose={onClose}
      title={
        isReviewStage ? "Video Preview Produk" : "Pindahkan ke Review"
      }
      description={`Pesanan ${order.id} · ${order.customerName}`}
      size="sm"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={moveOrder.isPending}
            className="rounded-full border border-border px-4 py-2 text-xs font-semibold transition hover:bg-muted disabled:opacity-60"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={moveOrder.isPending || url.trim().length === 0}
            className="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-2 text-xs font-bold text-primary-foreground transition hover:opacity-95 disabled:opacity-60"
          >
            {moveOrder.isPending ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Video className="size-3.5" aria-hidden="true" />
            )}
            {moveOrder.isPending
              ? "Menyimpan..."
              : isReviewStage
                ? "Simpan Preview"
                : "Simpan & Pindah ke Review"}
          </button>
        </>
      }
    >
      <div className="space-y-3">
        {order.isNeedPreview ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-900">
            <b>Pelanggan meminta preview.</b> Lampirkan video preview produk
            sebelum pesanan masuk tahap review.
          </div>
        ) : null}

        <div className="space-y-1">
          <label
            htmlFor="kanban-preview-url"
            className="text-xs font-bold uppercase text-muted-foreground"
          >
            Link Google Drive Video Preview
          </label>
          <input
            id="kanban-preview-url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://drive.google.com/file/d/.../view?usp=sharing"
            className="input py-2 text-sm"
            autoFocus
          />
        </div>

        <p className="rounded-xl bg-muted/40 p-3 text-[10px] leading-relaxed text-muted-foreground">
          Pastikan akses file Google Drive diatur ke{" "}
          <b>&quot;Anyone with the link&quot;</b> agar pelanggan bisa membuka
          video preview.
        </p>

        {error ? (
          <p className="text-[10px] font-semibold text-destructive">{error}</p>
        ) : null}
      </div>
    </Dialog>
  );
}
