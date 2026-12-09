"use client";

import Cropper, { type Area } from "react-easy-crop";
import { Crop, Loader2, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";

import { Dialog } from "@/components/ui/dialog";
import { getCroppedImageBlob } from "@/lib/crop-image";

import "react-easy-crop/react-easy-crop.css";

export function CropPhotoDialog({
  imageSrc,
  title,
  description,
  saving,
  cancelLabel = "Batal",
  onCancel,
  onSave,
}: {
  imageSrc: string;
  title: string;
  description: string;
  saving: boolean;
  cancelLabel?: string;
  onCancel: () => void;
  onSave: (blob: Blob) => Promise<void>;
}) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const busy = saving || processing;

  const handleSave = async () => {
    if (!area) {
      return;
    }

    setProcessing(true);
    setError(null);

    try {
      const blob = await getCroppedImageBlob(imageSrc, area);
      await onSave(blob);
    } catch (cropError) {
      setError(
        cropError instanceof Error
          ? cropError.message
          : "Gagal memproses crop foto.",
      );
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Dialog
      open
      onClose={busy ? () => {} : onCancel}
      title={title}
      description={description}
      size="md"
      footer={
        <>
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="rounded-full border border-border px-4 py-2 text-xs font-semibold transition hover:bg-muted disabled:opacity-60"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => void handleSave()}
            disabled={busy || !area}
            className="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-2 text-xs font-bold text-primary-foreground transition hover:opacity-95 disabled:opacity-60"
          >
            {busy ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Crop className="size-3.5" aria-hidden="true" />
            )}
            {busy ? "Memproses..." : "Simpan Crop"}
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="relative h-[min(60vh,420px)] w-full overflow-hidden rounded-2xl bg-neutral-950">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={1}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={(_, croppedAreaPixels) =>
              setArea(croppedAreaPixels)
            }
            showGrid
            restrictPosition
          />
        </div>

        <div className="flex items-center gap-2.5">
          <ZoomOut
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="range"
            min={1}
            max={3}
            step={0.01}
            value={zoom}
            onChange={(event) => setZoom(Number(event.target.value))}
            aria-label="Zoom foto"
            className="min-w-0 flex-1 accent-primary"
          />
          <ZoomIn
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={() => {
              setCrop({ x: 0, y: 0 });
              setZoom(1);
            }}
            disabled={busy}
            className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[10px] font-bold text-muted-foreground transition hover:bg-muted disabled:opacity-50"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            Reset
          </button>
        </div>

        <p className="text-[10px] leading-relaxed text-muted-foreground">
          Geser foto untuk mengatur posisi, gunakan slider untuk zoom. Area
          persegi di tengah akan menjadi foto final.
        </p>

        {error ? (
          <p className="rounded-xl bg-destructive/10 px-3 py-2 text-[10px] font-semibold text-destructive">
            {error}
          </p>
        ) : null}
      </div>
    </Dialog>
  );
}
