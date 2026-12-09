/* eslint-disable @next/next/no-img-element */
"use client";

import {
  ChevronLeft,
  ChevronRight,
  Crop,
  GripVertical,
  ImagePlus,
  Maximize2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Reorder } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { CropPhotoDialog } from "@/components/shared/crop-photo-dialog";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";

const acceptedTypes = ["image/jpeg", "image/png", "image/webp"];
const maxSize = 5 * 1024 * 1024;

export function OrderPhotoUploader({
  value,
  onChange,
  max = siteConfig.maxOrderPhotos,
  disabled,
}: {
  value: string[];
  onChange: (photos: string[]) => void;
  max?: number;
  disabled?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const objectUrlsRef = useRef<string[]>([]);
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);
  const [cropQueue, setCropQueue] = useState<
    Array<{ file: File; previewUrl: string }>
  >([]);
  const [cropIndex, setCropIndex] = useState(0);
  const [cropReplaceIndex, setCropReplaceIndex] = useState<number | null>(null);
  const [cropSource, setCropSource] = useState<string | null>(null);
  const [cropSaving, setCropSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const zoomPhoto =
    zoomIndex !== null ? value[zoomIndex] ?? null : null;
  const isZoomOpen = Boolean(zoomPhoto);

  useEffect(() => {
    return () => {
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
    };
  }, []);

  useEffect(() => {
    if (!isZoomOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isZoomOpen]);

  useEffect(() => {
    if (!isZoomOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setZoomIndex(null);
      }

      if (event.key === "ArrowLeft") {
        setZoomIndex((current) =>
          current === null
            ? null
            : (current - 1 + value.length) % value.length,
        );
      }

      if (event.key === "ArrowRight") {
        setZoomIndex((current) =>
          current === null ? null : (current + 1) % value.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isZoomOpen, value.length]);

  const uploadFile = async (file: File): Promise<string | null> => {
    if (!acceptedTypes.includes(file.type)) {
      setError("Format foto harus JPG, PNG, atau WebP.");
      return null;
    }

    if (file.size > maxSize) {
      setError("Ukuran tiap foto maksimal 5MB.");
      return null;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/uploads/order-photo", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Gagal mengunggah foto.");
      }

      return data.url;
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Gagal mengunggah foto.",
      );
      return null;
    }
  };

  const finishCrop = () => {
    if (cropReplaceIndex === null && cropQueue.length > 0) {
      const next = cropIndex + 1;

      if (next < cropQueue.length) {
        setCropIndex(next);
        setCropSource(cropQueue[next].previewUrl);
        return;
      }
    }

    for (const url of objectUrlsRef.current) {
      URL.revokeObjectURL(url);
    }

    objectUrlsRef.current = [];
    setCropSource(null);
    setCropQueue([]);
    setCropIndex(0);
    setCropReplaceIndex(null);
  };

  const handleFiles = (files: FileList) => {
    const remaining = max - value.length;

    if (remaining <= 0) {
      return;
    }

    const selected = Array.from(files).slice(0, remaining);

    if (selected.length === 0) {
      return;
    }

    setError(null);

    const nextQueue: Array<{ file: File; previewUrl: string }> = [];

    for (const file of selected) {
      if (!acceptedTypes.includes(file.type)) {
        setError("Format foto harus JPG, PNG, atau WebP.");
        continue;
      }

      if (file.size > maxSize) {
        setError("Ukuran tiap foto maksimal 5MB.");
        continue;
      }

      const previewUrl = URL.createObjectURL(file);
      objectUrlsRef.current.push(previewUrl);
      nextQueue.push({ file, previewUrl });
    }

    if (nextQueue.length > 0) {
      setCropQueue(nextQueue);
      setCropIndex(0);
      setCropReplaceIndex(null);
      setCropSource(nextQueue[0].previewUrl);
    }

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleCropSave = async (blob: Blob) => {
    setCropSaving(true);
    setError(null);

    const file = new File([blob], `foto-${Date.now()}.jpg`, {
      type: "image/jpeg",
    });
    const url = await uploadFile(file);

    if (!url) {
      setCropSaving(false);
      throw new Error("Gagal mengunggah foto hasil crop. Coba lagi.");
    }

    if (cropReplaceIndex !== null) {
      onChange(
        value.map((photo, index) =>
          index === cropReplaceIndex ? url : photo,
        ),
      );
    } else {
      onChange([...value, url].slice(0, max));
    }

    setCropSaving(false);
    finishCrop();
  };

  const handleCropCancel = () => {
    if (cropSaving) {
      return;
    }

    finishCrop();
  };

  const openCropForExisting = (index: number) => {
    setCropQueue([]);
    setCropIndex(0);
    setCropReplaceIndex(index);
    setCropSource(value[index]);
  };

  const removePhoto = (index: number) => {
    const next = value.filter((_, photoIndex) => photoIndex !== index);
    onChange(next);

    if (zoomIndex !== null && zoomIndex >= next.length) {
      setZoomIndex(next.length === 0 ? null : next.length - 1);
    }
  };

  const showPhoto = (direction: -1 | 1) => {
    setZoomIndex((current) => {
      if (current === null || value.length === 0) {
        return current;
      }

      return (current + direction + value.length) % value.length;
    });
  };

  const emptySlotCount = Math.max(0, max - value.length);
  const busy = disabled || cropSaving;

  const lightbox =
    isZoomOpen && zoomPhoto && typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
            onClick={() => setZoomIndex(null)}
            role="presentation"
          >
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setZoomIndex(null);
              }}
              aria-label="Tutup preview foto"
              className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            {value.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    showPhoto(-1);
                  }}
                  aria-label="Foto sebelumnya"
                  className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 sm:left-6"
                >
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    showPhoto(1);
                  }}
                  aria-label="Foto berikutnya"
                  className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 sm:right-6"
                >
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </>
            ) : null}

            <div
              className="flex max-h-[88vh] max-w-[92vw] items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={zoomPhoto}
                alt={`Foto ${(zoomIndex ?? 0) + 1}`}
                className="max-h-[88vh] max-w-[92vw] object-contain drop-shadow-2xl"
              />
            </div>

            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/45 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
              {(zoomIndex ?? 0) + 1} / {value.length}
            </span>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                const index = zoomIndex;
                setZoomIndex(null);

                if (index !== null) {
                  openCropForExisting(index);
                }
              }}
              className="absolute bottom-5 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              <Crop className="size-3.5" aria-hidden="true" />
              Atur posisi
            </button>
          </div>,
          document.body,
        )
      : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-foreground">
            Unggah Foto Kenangan
          </span>
          <span className="text-[11px] text-muted-foreground">
            Minimal {siteConfig.minOrderPhotos} foto, maksimal {max}.
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-full px-3 py-1 text-[10px] font-bold",
              value.length < siteConfig.minOrderPhotos
                ? "bg-destructive/10 text-destructive"
                : "bg-secondary text-primary",
            )}
          >
            {value.length}/{max} foto
          </span>
          {value.length > 0 ? (
            <button
              type="button"
              onClick={() => {
                onChange([]);
                setZoomIndex(null);
              }}
              disabled={busy}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[10px] font-semibold text-destructive transition hover:bg-destructive/10 disabled:opacity-50"
            >
              <Trash2 className="size-3" aria-hidden="true" />
              Hapus semua
            </button>
          ) : null}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={acceptedTypes.join(",")}
        multiple
        className="sr-only"
        disabled={busy || value.length >= max}
        onChange={(event) => {
          if (event.target.files) {
            void handleFiles(event.target.files);
          }
        }}
      />

      <Reorder.Group
        axis="xy"
        values={value}
        onReorder={onChange}
        className="grid grid-cols-3 gap-2.5 sm:grid-cols-5"
      >
        {value.map((photo, index) => (
          <Reorder.Item
            key={photo}
            value={photo}
            whileDrag={{ scale: 1.06, zIndex: 30 }}
            transition={{ type: "spring", stiffness: 500, damping: 40 }}
            className={cn(
              "group relative aspect-square cursor-grab touch-none overflow-hidden rounded-xl border-2 active:cursor-grabbing",
              index === 0
                ? "border-primary ring-2 ring-primary/20"
                : "border-border",
            )}
          >
            <img
              src={photo}
              alt={`Foto ${index + 1}`}
              className="pointer-events-none h-full w-full object-cover"
            />
            <span className="absolute left-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-black/80 text-[9px] font-bold text-white">
              {index + 1}
            </span>
            {index === 0 ? (
              <span className="absolute right-1.5 top-1.5 rounded bg-primary/90 px-1.5 py-0.5 text-[8px] font-bold uppercase text-primary-foreground">
                Depan
              </span>
            ) : (
              <span className="absolute right-1.5 top-1.5 flex size-5 items-center justify-center rounded bg-black/60 text-white group-hover:bg-black/80">
                <GripVertical className="size-3" aria-hidden="true" />
              </span>
            )}
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setZoomIndex(index);
              }}
              disabled={busy}
              className="absolute bottom-1.5 left-1.5 flex size-6 items-center justify-center rounded-full bg-black/60 text-white shadow-xs backdrop-blur-sm transition hover:bg-black/80 disabled:opacity-60"
              aria-label={`Zoom foto ${index + 1}`}
            >
              <Maximize2 className="size-3" aria-hidden="true" />
            </button>
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                removePhoto(index);
              }}
              disabled={busy}
              className="absolute bottom-1.5 right-1.5 flex size-6 items-center justify-center rounded-full bg-rose-600 text-white shadow-xs transition hover:bg-rose-700 disabled:opacity-60"
              aria-label={`Hapus foto ${index + 1}`}
            >
              <Trash2 className="size-3" aria-hidden="true" />
            </button>
          </Reorder.Item>
        ))}

        {Array.from({ length: emptySlotCount }).map((_, index) => {
          const slotNumber = value.length + index + 1;

          return (
            <li
              key={`empty-${slotNumber}`}
              className="relative aspect-square rounded-xl border-2 border-dashed border-border/70 bg-muted/30"
            >
              <span className="flex h-full flex-col items-center justify-center gap-1 text-[10px] text-muted-foreground">
                <ImagePlus className="size-5" aria-hidden="true" />
                {slotNumber}
              </span>
            </li>
          );
        })}
      </Reorder.Group>

      <p className="text-[10px] text-muted-foreground">
        Klik ikon zoom untuk preview, lalu <b>Atur posisi</b> untuk crop. Geser
        untuk mengubah urutan.
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy || value.length >= max}
          className="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-2 text-xs font-bold text-primary-foreground shadow-xs transition hover:opacity-95 disabled:opacity-60"
        >
          <Upload className="size-3.5" aria-hidden="true" />
          {value.length >= max ? "Foto sudah penuh" : "Pilih Foto"}
        </button>
        <span className="text-[10px] text-muted-foreground">
          JPG/PNG/WebP · maks 5MB per foto · crop 1:1
        </span>
      </div>

      {error ? (
        <p className="text-[10px] font-semibold text-destructive">{error}</p>
      ) : null}

      {lightbox}

      {cropSource ? (
        <CropPhotoDialog
          imageSrc={cropSource}
          title={
            cropReplaceIndex !== null
              ? "Atur Posisi Foto"
              : cropQueue.length > 1
                ? `Atur Posisi Foto (${cropIndex + 1}/${cropQueue.length})`
                : "Atur Posisi Foto"
          }
          description="Geser foto dan atur zoom agar pas di bingkai persegi 1:1."
          saving={cropSaving}
          cancelLabel={
            cropReplaceIndex === null && cropQueue.length > 1
              ? "Lewati"
              : "Batal"
          }
          onCancel={handleCropCancel}
          onSave={handleCropSave}
        />
      ) : null}
    </div>
  );
}
