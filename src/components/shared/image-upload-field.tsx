/* eslint-disable @next/next/no-img-element */
"use client";

import { ImageIcon, Loader2, Trash2, UploadCloud } from "lucide-react";
import { useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const acceptedTypes = ["image/jpeg", "image/png", "image/webp"];
const maxSize = 5 * 1024 * 1024;

export function ImageUploadField({
  label,
  value,
  onChange,
  description,
  disabled,
  previewClassName,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  description?: string;
  disabled?: boolean;
  previewClassName?: string;
}) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);

    if (!acceptedTypes.includes(file.type)) {
      setError("Format harus JPG, PNG, atau WebP.");
      return;
    }

    if (file.size > maxSize) {
      setError("Ukuran gambar maksimal 5MB.");
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/uploads/cloudinary", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Gagal mengunggah gambar.");
      }

      onChange(data.url);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Gagal mengunggah gambar.",
      );
    } finally {
      setUploading(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="text-xs font-bold uppercase text-muted-foreground"
        >
          {label}
        </label>
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            disabled={disabled || uploading}
            className="inline-flex items-center gap-1 text-[10px] font-semibold text-destructive transition hover:opacity-80 disabled:opacity-50"
          >
            <Trash2 className="size-3" aria-hidden="true" />
            Hapus
          </button>
        ) : null}
      </div>

      <div
        className={cn(
          "relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-muted/30",
          previewClassName,
        )}
      >
        {value ? (
          <img
            src={value}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-1 text-muted-foreground">
            <ImageIcon className="size-6" aria-hidden="true" />
            <span className="text-[10px]">Belum ada gambar</span>
          </div>
        )}

        {uploading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/50 text-xs font-semibold text-white">
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            Mengunggah…
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          id={inputId}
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
        <label
          htmlFor={inputId}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold transition hover:bg-muted",
            (disabled || uploading) && "pointer-events-none opacity-60",
          )}
        >
          <UploadCloud className="size-3.5" aria-hidden="true" />
          Upload ke Cloudinary
        </label>
        <span className="text-[10px] text-muted-foreground">
          JPG/PNG/WebP · maks 5MB
        </span>
      </div>

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="/gambar-lokal.jpg atau https://res.cloudinary.com/..."
        className="input py-1.5 font-mono text-[11px]"
        disabled={disabled}
      />

      {description ? (
        <p className="text-[10px] text-muted-foreground">{description}</p>
      ) : null}

      {error ? (
        <p className="text-[10px] font-semibold text-destructive">{error}</p>
      ) : null}
    </div>
  );
}
