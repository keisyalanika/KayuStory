"use client";

import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  ImageIcon,
  Plus,
  Trash2,
  Type,
} from "lucide-react";
import { useEffect } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ENGRAVING_MAX_CHARS,
  ENGRAVING_MAX_LAYERS,
  ENGRAVING_MAX_SIZE,
  ENGRAVING_MIN_SIZE,
  engravingFontGroups,
  engravingFonts,
  getEngravingFont,
} from "@/lib/config/engraving";
import { createDefaultEngraving, createTextLayer } from "@/lib/engraving";
import { cn } from "@/lib/utils";
import type {
  EngravingAlign,
  EngravingDesign,
  EngravingTextLayer,
} from "@/types/engraving";

import { EngravingImageUploader } from "./engraving-image-uploader";
import { EngravingPreview } from "./engraving-preview";

function nextLayerId(): string {
  return `layer-${Math.random().toString(36).slice(2, 10)}`;
}

const alignOptions: Array<{
  value: EngravingAlign;
  label: string;
  icon: typeof AlignLeft;
}> = [
  { value: "left", label: "Kiri", icon: AlignLeft },
  { value: "center", label: "Tengah", icon: AlignCenter },
  { value: "right", label: "Kanan", icon: AlignRight },
];

export function EngravingEditor({
  value,
  onChange,
  disabled,
}: {
  value: EngravingDesign | null;
  onChange: (design: EngravingDesign) => void;
  disabled?: boolean;
}) {
  const design = value ?? createDefaultEngraving();
  const layers = design.layers;

  useEffect(() => {
    if (!value) {
      onChange(createDefaultEngraving());
    }
  }, [onChange, value]);

  const updateDesign = (patch: Partial<EngravingDesign>) => {
    onChange({ ...design, ...patch });
  };

  const updateLayers = (nextLayers: EngravingTextLayer[]) => {
    onChange({ ...design, mode: "text", layers: nextLayers });
  };

  const updateLayer = (
    id: string,
    patch: Partial<EngravingTextLayer>,
  ) => {
    updateLayers(
      layers.map((layer) =>
        layer.id === id ? { ...layer, ...patch } : layer,
      ),
    );
  };

  const addLayer = () => {
    if (layers.length >= ENGRAVING_MAX_LAYERS) {
      return;
    }

    updateLayers([...layers, createTextLayer(nextLayerId())]);
  };

  const removeLayer = (id: string) => {
    updateLayers(layers.filter((layer) => layer.id !== id));
  };

  const moveLayer = (index: number, direction: -1 | 1) => {
    const target = index + direction;

    if (target < 0 || target >= layers.length) {
      return;
    }

    const nextLayers = [...layers];
    [nextLayers[index], nextLayers[target]] = [
      nextLayers[target],
      nextLayers[index],
    ];
    updateLayers(nextLayers);
  };

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-xl border border-border bg-muted/40 p-1">
        <button
          type="button"
          onClick={() => updateDesign({ mode: "text" })}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-bold transition",
            design.mode === "text"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Type className="size-3.5" aria-hidden="true" />
          Teks
        </button>
        <button
          type="button"
          onClick={() => updateDesign({ mode: "image" })}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-bold transition",
            design.mode === "image"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <ImageIcon className="size-3.5" aria-hidden="true" />
          Upload Gambar
        </button>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[1fr_300px]">
        <div className="space-y-3">
          {design.mode === "text" ? (
            <>
              {layers.map((layer, index) => (
                <div
                  key={layer.id}
                  className="space-y-2.5 rounded-2xl border border-border bg-card p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase text-muted-foreground">
                      Baris {index + 1}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveLayer(index, -1)}
                        disabled={disabled || index === 0}
                        className="flex size-7 items-center justify-center rounded-md border border-border text-muted-foreground transition hover:bg-muted disabled:opacity-40"
                        aria-label="Naikkan baris"
                      >
                        <ArrowUp className="size-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveLayer(index, 1)}
                        disabled={disabled || index === layers.length - 1}
                        className="flex size-7 items-center justify-center rounded-md border border-border text-muted-foreground transition hover:bg-muted disabled:opacity-40"
                        aria-label="Turunkan baris"
                      >
                        <ArrowDown className="size-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeLayer(layer.id)}
                        disabled={disabled}
                        className="flex size-7 items-center justify-center rounded-md border border-border text-destructive transition hover:bg-destructive/10 disabled:opacity-40"
                        aria-label="Hapus baris"
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <input
                    value={layer.text}
                    onChange={(event) =>
                      updateLayer(layer.id, { text: event.target.value })
                    }
                    maxLength={ENGRAVING_MAX_CHARS}
                    placeholder="Cth: Happy Anniversary"
                    className="input text-sm"
                    disabled={disabled}
                  />

                  <div className="grid gap-2 sm:grid-cols-2">
                    <Select
                      value={layer.font}
                      onValueChange={(value) =>
                        updateLayer(layer.id, {
                          font: value as EngravingTextLayer["font"],
                        })
                      }
                      disabled={disabled}
                    >
                      <SelectTrigger
                        className="w-full text-sm"
                        style={{
                          fontFamily: `var(${
                            getEngravingFont(layer.font).variable
                          })`,
                        }}
                        aria-label={`Font baris ${index + 1}`}
                      >
                        <SelectValue placeholder="Pilih font" />
                      </SelectTrigger>
                      <SelectContent>
                        {engravingFontGroups.map((group) => (
                          <SelectGroup key={group}>
                            <SelectLabel>{group}</SelectLabel>
                            {engravingFonts
                              .filter((font) => font.group === group)
                              .map((font) => (
                                <SelectItem
                                  key={font.id}
                                  value={font.id}
                                  style={{
                                    fontFamily: `var(${font.variable})`,
                                  }}
                                >
                                  {font.label}
                                </SelectItem>
                              ))}
                          </SelectGroup>
                        ))}
                      </SelectContent>
                    </Select>

                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min={ENGRAVING_MIN_SIZE}
                        max={ENGRAVING_MAX_SIZE}
                        value={layer.size}
                        onChange={(event) =>
                          updateLayer(layer.id, {
                            size: Number(event.target.value),
                          })
                        }
                        className="min-w-0 flex-1 accent-primary"
                        disabled={disabled}
                        aria-label={`Ukuran baris ${index + 1}`}
                      />
                      <input
                        type="number"
                        min={ENGRAVING_MIN_SIZE}
                        max={ENGRAVING_MAX_SIZE}
                        value={layer.size}
                        onFocus={(event) => event.currentTarget.select()}
                        onChange={(event) => {
                          const nextSize = Number(event.target.value);

                          if (!Number.isFinite(nextSize)) {
                            return;
                          }

                          updateLayer(layer.id, {
                            size: Math.min(
                              ENGRAVING_MAX_SIZE,
                              Math.max(ENGRAVING_MIN_SIZE, nextSize),
                            ),
                          });
                        }}
                        className="input w-16 text-center font-mono text-xs"
                        disabled={disabled}
                        aria-label={`Ukuran font baris ${index + 1}`}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {alignOptions.map((option) => {
                        const Icon = option.icon;

                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() =>
                              updateLayer(layer.id, { align: option.value })
                            }
                            disabled={disabled}
                            className={cn(
                              "flex size-7 items-center justify-center rounded-md border transition",
                              layer.align === option.value
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border text-muted-foreground hover:bg-muted",
                            )}
                            aria-label={`Align ${option.label}`}
                          >
                            <Icon className="size-3.5" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-[10px] text-muted-foreground">
                      {layer.text.length}/{ENGRAVING_MAX_CHARS}
                    </span>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addLayer}
                disabled={disabled || layers.length >= ENGRAVING_MAX_LAYERS}
                className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border px-4 py-2 text-[11px] font-bold text-muted-foreground transition hover:bg-muted disabled:opacity-50"
              >
                <Plus className="size-3.5" aria-hidden="true" />
                Tambah baris teks ({layers.length}/{ENGRAVING_MAX_LAYERS})
              </button>
            </>
          ) : (
            <EngravingImageUploader
              value={design.image}
              onChange={(image) => updateDesign({ image })}
              disabled={disabled}
            />
          )}
        </div>

        <div className="space-y-2 lg:sticky lg:top-24">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Pratinjau Ukiran · Latar Putih
          </span>
          <div className="rounded-2xl border border-border bg-muted/20 p-2">
            <EngravingPreview design={design} className="rounded-xl" />
          </div>
          <p className="text-[10px] leading-relaxed text-muted-foreground">
            Tulisan/desain akan diukir hitam pada tutup kayu. Area ukiran
            berbentuk persegi.
          </p>
        </div>
      </div>
    </div>
  );
}
