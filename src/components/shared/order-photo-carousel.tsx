/* eslint-disable @next/next/no-img-element */
"use client";

import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export function OrderPhotoCarousel({
  photos,
  fallback,
  alt,
  className,
  aspect = "video",
  fit = "cover",
  showThumbnails = true,
  dark = false,
  cropAction,
}: {
  photos: string[];
  fallback?: string;
  alt: string;
  className?: string;
  aspect?: "square" | "video" | "photo";
  fit?: "cover" | "contain";
  showThumbnails?: boolean;
  dark?: boolean;
  cropAction?: (photo: string, index: number) => ReactNode;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const images = photos.length > 0 ? photos : fallback ? [fallback] : [];

  if (images.length === 0) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-muted/20 text-muted-foreground",
          aspect === "square"
            ? "aspect-square"
            : aspect === "photo"
              ? "aspect-[4/3]"
              : "aspect-video",
          className,
        )}
      >
        <ImageIcon className="size-7" aria-hidden="true" />
        <span className="text-[11px]">Belum ada foto</span>
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, images.length - 1);
  const active = images[safeIndex];
  const canSlide = images.length > 1;

  const goTo = (direction: -1 | 1) => {
    setActiveIndex(
      (current) => (current + direction + images.length) % images.length,
    );
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border",
          dark ? "bg-neutral-950" : "bg-black/5",
          aspect === "square"
            ? "aspect-square"
            : aspect === "photo"
              ? "aspect-[4/3]"
              : "aspect-video",
        )}
      >
        <img
          src={active}
          alt={`${alt} ${safeIndex + 1}`}
          className={cn(
            "h-full w-full",
            fit === "contain" ? "object-contain" : "object-cover",
          )}
        />

        {canSlide ? (
          <>
            <button
              type="button"
              onClick={() => goTo(-1)}
              aria-label="Foto sebelumnya"
              className="absolute left-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(1)}
              aria-label="Foto berikutnya"
              className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
            <span className="absolute bottom-2 left-2 rounded-full bg-black/65 px-2 py-0.5 text-[9px] font-bold text-white">
              {safeIndex + 1} / {images.length}
            </span>
          </>
        ) : null}
      </div>

      {cropAction ? cropAction(active, safeIndex) : null}

      {showThumbnails && canSlide ? (
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {images.map((photo, index) => (
            <button
              key={`${photo}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Lihat foto ${index + 1}`}
              aria-pressed={index === safeIndex}
              className={cn(
                "relative size-11 shrink-0 overflow-hidden rounded-lg border-2 transition",
                index === safeIndex
                  ? "border-primary ring-1 ring-primary/25"
                  : "border-border opacity-75 hover:opacity-100",
              )}
            >
              <img
                src={photo}
                alt={`Thumbnail ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
