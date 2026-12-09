"use client";

import { Crop } from "lucide-react";
import { useState } from "react";

import { CropPhotoDialog } from "@/components/shared/crop-photo-dialog";
import { cn } from "@/lib/utils";

export function CropPhotoButton({
  photo,
  title = "Atur Posisi Foto",
  disabled,
  className,
  onSave,
}: {
  photo: string;
  title?: string;
  disabled?: boolean;
  className?: string;
  onSave: (url: string) => void;
}) {
  const [open, setOpen] = useState(false);

  const handleSave = async (blob: Blob) => {
    const formData = new FormData();
    formData.append(
      "file",
      new File([blob], `foto-${Date.now()}.jpg`, { type: "image/jpeg" }),
    );

    const response = await fetch("/api/uploads/order-photo", {
      method: "POST",
      body: formData,
    });

    const data = (await response.json()) as {
      url?: string;
      error?: string;
    };

    if (!response.ok || !data.url) {
      throw new Error(data.error ?? "Gagal mengunggah foto hasil crop.");
    }

    onSave(data.url);
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={disabled}
        className={cn(
          "inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[10px] font-bold text-primary transition hover:bg-muted disabled:opacity-50",
          className,
        )}
      >
        <Crop className="size-3" aria-hidden="true" />
        Atur Posisi Foto
      </button>

      {open ? (
        <CropPhotoDialog
          imageSrc={photo}
          title={title}
          description="Geser foto dan atur zoom agar pas di bingkai persegi 1:1."
          saving={false}
          onCancel={() => setOpen(false)}
          onSave={handleSave}
        />
      ) : null}
    </>
  );
}
