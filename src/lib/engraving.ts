import {
  ENGRAVING_DEFAULT_FONT,
  ENGRAVING_DEFAULT_SIZE,
  ENGRAVING_MAX_LAYERS,
} from "@/lib/config/engraving";
import type { EngravingDesign, EngravingTextLayer } from "@/types/engraving";

export function createTextLayer(id: string): EngravingTextLayer {
  return {
    id,
    text: "",
    font: ENGRAVING_DEFAULT_FONT,
    size: ENGRAVING_DEFAULT_SIZE,
    align: "center",
  };
}

export function createDefaultEngraving(): EngravingDesign {
  return {
    mode: "text",
    layers: [createTextLayer("layer-1")],
    image: null,
  };
}

export function normalizeEngravingDesign(
  design: EngravingDesign | null | undefined,
): EngravingDesign | null {
  if (!design) {
    return null;
  }

  if (design.mode === "image") {
    return {
      ...design,
      layers: design.layers.slice(0, ENGRAVING_MAX_LAYERS),
    };
  }

  const layers = design.layers
    .map((layer) => ({ ...layer, text: layer.text.trim() }))
    .filter((layer) => layer.text.length > 0)
    .slice(0, ENGRAVING_MAX_LAYERS);

  return { ...design, layers };
}

export function engravingSummary(
  design: EngravingDesign | null | undefined,
  fallback: string,
): string {
  if (!design) {
    return fallback;
  }

  if (design.mode === "image") {
    return "[Desain ukiran: upload gambar]";
  }

  const text = design.layers
    .map((layer) => layer.text.trim())
    .filter((value) => value.length > 0)
    .join(" / ");

  return text || fallback;
}
