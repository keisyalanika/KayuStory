import { z } from "zod";

const hexColorPattern = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

const colorFields = {
  code: z
    .string()
    .trim()
    .min(1, "Kode warna wajib diisi.")
    .max(255, "Kode warna terlalu panjang."),
  name: z
    .string()
    .trim()
    .min(1, "Nama warna wajib diisi.")
    .max(255, "Nama warna terlalu panjang."),
  label: z.string().trim().max(255, "Label terlalu panjang."),
  hex: z
    .string()
    .trim()
    .regex(hexColorPattern, "Format hex harus #RRGGBB atau #RGB."),
  borderHex: z.string().trim().max(20, "Hex border terlalu panjang."),
  tone: z.string().trim().max(255, "Tone terlalu panjang."),
  description: z.string().trim().max(2000, "Deskripsi terlalu panjang."),
  imageUrl: z.string().trim().max(500, "URL gambar terlalu panjang."),
};

export const productColorFormSchema = z.object(colorFields);

export const productFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nama produk wajib diisi.")
    .max(255, "Nama produk terlalu panjang."),
  titleFormatted: z.string().trim().max(255, "Judul terlalu panjang."),
  badge: z.string().trim().max(255, "Badge terlalu panjang."),
  tag: z.string().trim().max(255, "Tag terlalu panjang."),
  description: z.string().trim().max(5000, "Deskripsi terlalu panjang."),
  price: z
    .string()
    .trim()
    .min(1, "Harga promo wajib diisi.")
    .regex(/^\d+$/, "Harga harus berupa angka.")
    .max(12, "Harga terlalu besar."),
  normalPrice: z
    .string()
    .trim()
    .min(1, "Harga normal wajib diisi.")
    .regex(/^\d+$/, "Harga harus berupa angka.")
    .max(12, "Harga terlalu besar."),
  imageUrl: z
    .string()
    .trim()
    .min(1, "Gambar utama wajib diisi.")
    .max(500, "URL gambar terlalu panjang."),
  lineupUrl: z.string().trim().max(500, "URL lineup terlalu panjang."),
  material: z.string().trim().max(255, "Material terlalu panjang."),
  capacity: z.string().trim().max(255, "Kapasitas terlalu panjang."),
  charger: z.string().trim().max(255, "Charger terlalu panjang."),
  leadTime: z.string().trim().max(255, "Lead time terlalu panjang."),
  features: z.array(z.string().trim().max(255, "Fitur terlalu panjang.")),
  colors: z.array(productColorFormSchema),
});

export const productCreateSchema = z.object({
  name: z.string().trim().min(1).max(255),
  titleFormatted: z.string().trim().max(255),
  badge: z.string().trim().max(255),
  tag: z.string().trim().max(255),
  description: z.string().trim().max(5000),
  price: z.number().int().min(0).max(1_000_000_000),
  normalPrice: z.number().int().min(0).max(1_000_000_000),
  imageUrl: z.string().trim().min(1).max(500),
  lineupUrl: z.string().trim().max(500),
  material: z.string().trim().max(255),
  capacity: z.string().trim().max(255),
  charger: z.string().trim().max(255),
  leadTime: z.string().trim().max(255),
  features: z.array(z.string().trim().min(1).max(255)).max(30),
  colors: z.array(z.object(colorFields)).max(30),
});

export const productUpdateSchema = productCreateSchema.extend({
  id: z.number().int().positive(),
});

export const productDeleteSchema = z.object({
  id: z.number().int().positive(),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
export type ProductCreateInput = z.infer<typeof productCreateSchema>;
export type ProductUpdateInput = z.infer<typeof productUpdateSchema>;

export function toProductPayload(values: ProductFormValues): ProductCreateInput {
  return {
    name: values.name,
    titleFormatted: values.titleFormatted,
    badge: values.badge,
    tag: values.tag,
    description: values.description,
    price: Number(values.price),
    normalPrice: Number(values.normalPrice),
    imageUrl: values.imageUrl,
    lineupUrl: values.lineupUrl,
    material: values.material,
    capacity: values.capacity,
    charger: values.charger,
    leadTime: values.leadTime,
    features: values.features
      .map((feature) => feature.trim())
      .filter((feature) => feature.length > 0),
    colors: values.colors.map((color) => ({
      code: color.code,
      name: color.name,
      label: color.label,
      hex: color.hex,
      borderHex: color.borderHex,
      tone: color.tone,
      description: color.description,
      imageUrl: color.imageUrl,
    })),
  };
}

export function buildProductDefaults(
  product?: {
    name: string;
    titleFormatted: string;
    badge: string;
    tag: string;
    description: string;
    price: number;
    normalPrice: number;
    imageUrl: string;
    lineupUrl: string | null;
    material: string;
    capacity: string;
    charger: string;
    leadTime: string;
    features: string[];
    colors: {
      id: string;
      name: string;
      label: string;
      hex: string;
      borderHex: string | null;
      tone: string;
      description: string;
      imageUrl: string | null;
    }[];
  } | null,
): ProductFormValues {
  return {
    name: product?.name ?? "",
    titleFormatted: product?.titleFormatted ?? "",
    badge: product?.badge ?? "",
    tag: product?.tag ?? "",
    description: product?.description ?? "",
    price: product ? String(product.price) : "",
    normalPrice: product ? String(product.normalPrice) : "",
    imageUrl: product?.imageUrl ?? "",
    lineupUrl: product?.lineupUrl ?? "",
    material: product?.material ?? "",
    capacity: product?.capacity ?? "",
    charger: product?.charger ?? "",
    leadTime: product?.leadTime ?? "",
    features: product && product.features.length > 0 ? product.features : [""],
    colors:
      product?.colors.map((color) => ({
        code: color.id,
        name: color.name,
        label: color.label,
        hex: color.hex,
        borderHex: color.borderHex ?? "",
        tone: color.tone,
        description: color.description,
        imageUrl: color.imageUrl ?? "",
      })) ?? [],
  };
}
