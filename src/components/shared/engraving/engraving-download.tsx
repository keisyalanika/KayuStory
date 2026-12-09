"use client";

import { Download, Loader2 } from "lucide-react";
import { useRef, useState } from "react";

import type { EngravingDesign } from "@/types/engraving";

import { EngravingPreview } from "./engraving-preview";

function cloudinaryAttachmentUrl(url: string): string {
  return url.includes("/upload/")
    ? url.replace("/upload/", "/upload/fl_attachment/")
    : url;
}

export function EngravingDownload({
  design,
  orderId,
}: {
  design: EngravingDesign;
  orderId: string;
}) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const downloadTextPng = async () => {
    if (!canvasRef.current) {
      return;
    }

    setBusy(true);
    setError(null);

    try {
      await document.fonts.ready;

      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(canvasRef.current, {
        pixelRatio: 5,
        backgroundColor: "#ffffff",
        cacheBust: true,
      });

      const link = document.createElement("a");
      link.download = `ukiran-${orderId}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      setError("Gagal membuat file PNG. Coba lagi.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="max-w-sm rounded-2xl border border-border bg-muted/20 p-2">
        <EngravingPreview design={design} canvasRef={canvasRef} />
      </div>

      {design.mode === "image" && design.image ? (
        <a
          href={cloudinaryAttachmentUrl(design.image.url)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11px] font-bold text-primary-foreground transition hover:opacity-90"
        >
          <Download className="size-3.5" aria-hidden="true" />
          Unduh gambar ukiran
        </a>
      ) : (
        <button
          type="button"
          onClick={() => void downloadTextPng()}
          disabled={busy}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11px] font-bold text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
        >
          {busy ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="size-3.5" aria-hidden="true" />
          )}
          {busy ? "Menyiapkan PNG..." : "Unduh PNG ukiran"}
        </button>
      )}

      {error ? (
        <p className="text-[10px] font-semibold text-destructive">{error}</p>
      ) : null}
    </div>
  );
}
