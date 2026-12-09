import type { EngravingFontId } from "@/lib/config/engraving";

export type EngravingAlign = "left" | "center" | "right";

export type EngravingTextLayer = {
  id: string;
  text: string;
  font: EngravingFontId;
  size: number;
  align: EngravingAlign;
};

export type EngravingImage = {
  url: string;
  publicId?: string;
};

export type EngravingMode = "text" | "image";

export type EngravingDesign = {
  mode: EngravingMode;
  layers: EngravingTextLayer[];
  image: EngravingImage | null;
};
