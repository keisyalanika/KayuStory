"use client";

import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

export function OrderPhotoGallery({ photos }: { photos: string[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (photos.length === 0) {
    return (
      <div className="flex aspect-square flex-col items-center justify-center gap-2 bg-muted/20 text-muted-foreground">
        <ImageIcon className="size-8" aria-hidden="true" />
        <span className="text-xs">Belum ada foto pesanan</span>
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, photos.length - 1);
  const active = photos[safeIndex] ?? photos[0];
  const activeIsUploaded = active.startsWith("https://res.cloudinary.com/");

  return (
    <div>
      <div className="relative aspect-square bg-black/5">
        <Image
          src={active}
          alt={`Foto ${safeIndex + 1}`}
          fill
          sizes="(max-width: 1024px) 100vw, 720px"
          className="object-cover"
          priority
        />
        <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-bold text-white">
          Foto {safeIndex + 1} / {photos.length}
        </span>
        {!activeIsUploaded ? (
          <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
            Foto Contoh
          </span>
        ) : null}
      </div>

      <div className="p-5 pt-3">
        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
          {photos.map((photo, index) => {
            const selected = index === safeIndex;
            const uploaded = photo.startsWith("https://res.cloudinary.com/");

            return (
              <button
                key={`${photo}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={selected}
                aria-label={`Lihat foto ${index + 1}`}
                className={cn(
                  "relative aspect-square overflow-hidden rounded-lg border-2 bg-black transition",
                  selected
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-border opacity-85 hover:opacity-100",
                )}
              >
                <Image
                  src={photo}
                  alt={`Foto ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
                <span className="absolute left-0.5 top-0.5 flex size-4 items-center justify-center rounded bg-black/80 text-[8px] font-bold text-white">
                  {index + 1}
                </span>
                {!uploaded ? (
                  <span className="absolute bottom-0.5 right-0.5 rounded bg-black/70 px-1 py-0.5 text-[6px] font-bold uppercase text-white">
                    Contoh
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">
          Klik thumbnail untuk melihat foto besar.
        </p>
      </div>
    </div>
  );
}
