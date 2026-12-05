/* eslint-disable @next/next/no-img-element */
"use client";

import { GripVertical, ImagePlus, Loader2, Trash2, Upload } from "lucide-react";
import { Reorder } from "motion/react";
import { useRef, useState } from "react";

import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";

const acceptedTypes = ["image/jpeg", "image/png", "image/webp"];
const maxSize = 5 * 1024 * 1024;

export function OrderPhotoUploader({
  value,
  onChange,
  max = 16,
  disabled,
}: {
  value: string[];
  onChange: (photos: string[]) => void;
  max?: number;
  disabled?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = async (files: FileList) => {
    const remaining = max - value.length;

    if (remaining <= 0) {
      return;
    }

    const selected = Array.from(files).slice(0, remaining);

    if (selected.length === 0) {
      return;
    }

    setError(null);
    setUploading(true);

    const uploaded: string[] = [];

    for (const file of selected) {
      if (!acceptedTypes.includes(file.type)) {
        setError("Format foto harus JPG, PNG, atau WebP.");
        continue;
      }

      if (file.size > maxSize) {
        setError("Ukuran tiap foto maksimal 5MB.");
        continue;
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

        uploaded.push(data.url);
      } catch (uploadError) {
        setError(
          uploadError instanceof Error
            ? uploadError.message
            : "Gagal mengunggah foto.",
        );
      }
    }

    if (uploaded.length > 0) {
      onChange([...value, ...uploaded].slice(0, max));
    }

    setUploading(false);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const removePhoto = (index: number) => {
    onChange(value.filter((_, photoIndex) => photoIndex !== index));
  };

  const emptySlotCount = Math.max(0, max - value.length);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-foreground">
            Unggah Foto Kenangan
          </span>
          <span className="text-[11px] text-muted-foreground">
            Minimal {siteConfig.minOrderPhotos} foto, maksimal 16. Foto #1
            menjadi tampilan depan box.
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
              onClick={() => onChange([])}
              disabled={disabled || uploading}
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
        disabled={disabled || uploading || value.length >= max}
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
        className="grid grid-cols-4 gap-2 sm:grid-cols-8"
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
            <span className="absolute left-1 top-1 flex size-5 items-center justify-center rounded-full bg-black/80 text-[9px] font-bold text-white">
              {index + 1}
            </span>
            {index === 0 ? (
              <span className="absolute bottom-1 left-1 right-6 truncate rounded bg-black/75 px-1 py-0.5 text-center text-[8px] font-bold text-white">
                Foto Depan
              </span>
            ) : null}
            <span className="absolute bottom-1 right-1 flex size-4 items-center justify-center rounded bg-black/60 text-white">
              <GripVertical className="size-2.5" aria-hidden="true" />
            </span>
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                removePhoto(index);
              }}
              disabled={disabled || uploading}
              className="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white shadow-xs transition hover:bg-rose-700 disabled:opacity-60"
              aria-label={`Hapus foto ${index + 1}`}
            >
              <Trash2 className="size-2.5" aria-hidden="true" />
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
              <span className="flex h-full flex-col items-center justify-center gap-1 text-[9px] text-muted-foreground">
                <ImagePlus className="size-4" aria-hidden="true" />
                {slotNumber}
              </span>
            </li>
          );
        })}
      </Reorder.Group>

      <p className="text-[10px] text-muted-foreground">
        Tarik foto untuk mengubah urutan. Foto #1 adalah tampilan depan.
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={disabled || uploading || value.length >= max}
          className="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-2 text-xs font-bold text-primary-foreground shadow-xs transition hover:opacity-95 disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Upload className="size-3.5" aria-hidden="true" />
          )}
          {uploading
            ? "Mengunggah foto..."
            : value.length >= max
              ? "Foto sudah penuh"
              : "Pilih Foto"}
        </button>
        <span className="text-[10px] text-muted-foreground">
          JPG/PNG/WebP · maks 5MB per foto · tanpa kompresi
        </span>
      </div>

      {error ? (
        <p className="text-[10px] font-semibold text-destructive">{error}</p>
      ) : null}
    </div>
  );
}
