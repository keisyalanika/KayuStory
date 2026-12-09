/* eslint-disable @next/next/no-img-element */
"use client";

import { ImagePlus, Loader2, Trash2, Upload } from "lucide-react";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils";
import type { EngravingImage } from "@/types/engraving";

const acceptedTypes = ["image/png", "image/jpeg", "image/webp"];
const maxSize = 5 * 1024 * 1024;
const minDimension = 1000;

async function readImageSize(
  file: File,
): Promise<{ width: number; height: number }> {
  const objectUrl = URL.createObjectURL(file);

  try {
    return await new Promise((resolve, reject) => {
      const image = new Image();

      image.onload = () =>
        resolve({
          width: image.naturalWidth,
          height: image.naturalHeight,
        });
      image.onerror = () => reject(new Error("Gagal membaca gambar."));
      image.src = objectUrl;
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function EngravingImageUploader({
  value,
  onChange,
  disabled,
}: {
  value: EngravingImage | null;
  onChange: (image: EngravingImage | null) => void;
  disabled?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);

    if (!acceptedTypes.includes(file.type)) {
      setError("Format gambar harus PNG, JPG, atau WebP.");
      return;
    }

    if (file.size > maxSize) {
      setError("Ukuran gambar maksimal 5MB.");
      return;
    }

    try {
      const size = await readImageSize(file);

      if (size.width < minDimension || size.height < minDimension) {
        setError(
          `Resolusi gambar minimal ${minDimension}×${minDimension}px.`,
        );
        return;
      }
    } catch {
      setError("Gagal membaca gambar. Coba file lain.");
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/uploads/engraving", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        url?: string;
        publicId?: string;
        error?: string;
      };

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Gagal mengunggah gambar ukiran.");
      }

      onChange({ url: data.url, publicId: data.publicId });
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Gagal mengunggah gambar ukiran.",
      );
    } finally {
      setUploading(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept={acceptedTypes.join(",")}
        className="sr-only"
        disabled={disabled || uploading}
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (file) {
            void handleFile(file);
          }
        }}
      />

      {value ? (
        <div className="space-y-2">
          <div className="relative aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border border-border bg-white">
            <img
              src={value.url}
              alt="Desain ukiran"
              className="h-full w-full object-contain p-4"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={disabled || uploading}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-[11px] font-semibold transition hover:bg-muted disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="size-3.5" aria-hidden="true" />
              )}
              Ganti gambar
            </button>
            <button
              type="button"
              onClick={() => {
                onChange(null);
                setError(null);
              }}
              disabled={disabled || uploading}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-[11px] font-semibold text-destructive transition hover:bg-destructive/10 disabled:opacity-50"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
              Hapus
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={disabled || uploading}
          className={cn(
            "flex aspect-square w-full max-w-[320px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-muted/20 text-muted-foreground transition hover:bg-muted/40 disabled:opacity-50",
          )}
        >
          {uploading ? (
            <Loader2 className="size-7 animate-spin" aria-hidden="true" />
          ) : (
            <ImagePlus className="size-7" aria-hidden="true" />
          )}
          <span className="text-xs font-bold">
            {uploading ? "Mengunggah..." : "Upload gambar ukiran"}
          </span>
          <span className="max-w-[220px] text-center text-[10px] leading-relaxed">
            PNG/JPG/WebP, maks 5MB, minimal {minDimension}×{minDimension}px
          </span>
        </button>
      )}

      <div className="rounded-xl bg-muted/40 p-3 text-[10px] leading-relaxed text-muted-foreground">
        <b>Tips desain:</b> gunakan gambar hitam-putih dengan latar putih atau
        transparan, kontras tinggi, dan tanpa foto berwarna. Area ukiran
        berbentuk persegi.
      </div>

      {error ? (
        <p className="rounded-xl bg-destructive/10 px-3 py-2 text-[10px] font-semibold text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
