"use client";

import { Download, Loader2 } from "lucide-react";
import { useState } from "react";

export function OrderPhotosDownloadButton({
  orderId,
}: {
  orderId: string;
}) {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    setDownloading(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/admin/orders/${encodeURIComponent(orderId)}/photos/zip`,
        { credentials: "same-origin" },
      );

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;

        throw new Error(data?.error ?? "Gagal membuat ZIP foto.");
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = objectUrl;
      link.download = `kayustory-${orderId}-foto.zip`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch (downloadError) {
      setError(
        downloadError instanceof Error
          ? downloadError.message
          : "Gagal mengunduh ZIP foto.",
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={handleDownload}
        disabled={downloading}
        className="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-1.5 text-[11px] font-bold text-primary-foreground shadow-xs transition hover:opacity-95 disabled:opacity-60"
      >
        {downloading ? (
          <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
        ) : (
          <Download className="size-3.5" aria-hidden="true" />
        )}
        {downloading ? "Menyiapkan ZIP..." : "Unduh ZIP Foto"}
      </button>
      {error ? (
        <span className="text-[10px] font-semibold text-destructive">
          {error}
        </span>
      ) : null}
    </div>
  );
}
