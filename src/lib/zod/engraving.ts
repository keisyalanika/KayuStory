import { z } from "zod";

import {
  ENGRAVING_FONT_IDS,
  ENGRAVING_MAX_LAYERS,
  ENGRAVING_MAX_CHARS,
  ENGRAVING_MAX_SIZE,
  ENGRAVING_MIN_SIZE,
} from "@/lib/config/engraving";

export const engravingTextLayerSchema = z.object({
  id: z.string().trim().min(1).max(64),
  text: z
    .string()
    .trim()
    .min(1, "Teks ukiran tidak boleh kosong.")
    .max(
      ENGRAVING_MAX_CHARS,
      `Maksimal ${ENGRAVING_MAX_CHARS} karakter per baris.`,
    ),
  font: z.enum(ENGRAVING_FONT_IDS),
  size: z
    .number()
    .int()
    .min(ENGRAVING_MIN_SIZE, `Ukuran minimal ${ENGRAVING_MIN_SIZE}px.`)
    .max(ENGRAVING_MAX_SIZE, `Ukuran maksimal ${ENGRAVING_MAX_SIZE}px.`),
  align: z.enum(["left", "center", "right"]),
});

export const engravingImageSchema = z.object({
  url: z
    .string()
    .trim()
    .url("URL gambar tidak valid.")
    .refine(
      (value) => value.startsWith("https://res.cloudinary.com/"),
      "Gambar ukiran harus diunggah melalui Kayu Story.",
    ),
  publicId: z.string().trim().max(255).optional(),
});

export const engravingDesignSchema = z
  .object({
    mode: z.enum(["text", "image"]),
    layers: z.array(engravingTextLayerSchema).max(ENGRAVING_MAX_LAYERS),
    image: engravingImageSchema.nullable(),
  })
  .superRefine((value, ctx) => {
    if (
      value.mode === "text" &&
      value.layers.filter((layer) => layer.text.trim().length > 0).length === 0
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["layers"],
        message: "Isi minimal satu baris teks ukiran.",
      });
    }

    if (value.mode === "image" && !value.image) {
      ctx.addIssue({
        code: "custom",
        path: ["image"],
        message: "Upload gambar desain ukiran terlebih dahulu.",
      });
    }
  });
