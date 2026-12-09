import { z } from "zod";

import { siteConfig } from "@/lib/config/site";
import { engravingDesignSchema } from "@/lib/zod/engraving";

const phonePattern = /^[0-9+\-\s()]{6,30}$/;

export const checkoutShippingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nama penerima wajib diisi.")
    .max(120, "Nama terlalu panjang."),
  phone: z
    .string()
    .trim()
    .min(6, "Nomor WhatsApp minimal 6 digit.")
    .max(30, "Nomor WhatsApp terlalu panjang.")
    .regex(phonePattern, "Format nomor WhatsApp tidak valid."),
  street: z
    .string()
    .trim()
    .min(1, "Alamat jalan wajib diisi.")
    .max(255, "Alamat terlalu panjang."),
  benchmark: z
    .string()
    .trim()
    .min(1, "Patokan lokasi wajib diisi.")
    .max(255, "Patokan terlalu panjang."),
  province: z
    .string()
    .trim()
    .min(1, "Provinsi wajib diisi.")
    .max(120, "Provinsi terlalu panjang."),
  provinceCode: z
    .string()
    .trim()
    .regex(/^\d{2}$/, "Provinsi wajib dipilih."),
  city: z
    .string()
    .trim()
    .min(1, "Kota/kabupaten wajib diisi.")
    .max(120, "Kota terlalu panjang."),
  cityCode: z
    .string()
    .trim()
    .regex(/^\d{2}\.\d{2}$/, "Kota/kabupaten wajib dipilih."),
  district: z
    .string()
    .trim()
    .min(1, "Kecamatan wajib diisi.")
    .max(120, "Kecamatan terlalu panjang."),
  districtCode: z
    .string()
    .trim()
    .regex(/^\d{2}\.\d{2}\.\d{2}$/, "Kecamatan wajib dipilih."),
  subdistrict: z
    .string()
    .trim()
    .min(1, "Kelurahan/desa wajib diisi.")
    .max(120, "Kelurahan terlalu panjang."),
  subdistrictCode: z
    .string()
    .trim()
    .regex(/^\d{2}\.\d{2}\.\d{2}\.\d{4}$/, "Kelurahan/desa wajib dipilih."),
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{5}$/, "Kode pos harus 5 digit."),
  courierNote: z
    .string()
    .trim()
    .max(255, "Catatan kurir terlalu panjang."),
}).superRefine((value, ctx) => {
  if (
    value.provinceCode &&
    value.cityCode &&
    !value.cityCode.startsWith(`${value.provinceCode}.`)
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["cityCode"],
      message: "Kota/kabupaten tidak sesuai dengan provinsi.",
    });
  }

  if (
    value.cityCode &&
    value.districtCode &&
    !value.districtCode.startsWith(`${value.cityCode}.`)
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["districtCode"],
      message: "Kecamatan tidak sesuai dengan kota/kabupaten.",
    });
  }

  if (
    value.districtCode &&
    value.subdistrictCode &&
    !value.subdistrictCode.startsWith(`${value.districtCode}.`)
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["subdistrictCode"],
      message: "Kelurahan tidak sesuai dengan kecamatan.",
    });
  }
});

const checkoutPhotoUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(500)
  .refine(
    (value) =>
      value.startsWith("/") ||
      value.startsWith("https://res.cloudinary.com/"),
    "URL foto tidak valid.",
  );

export const checkoutSchema = z.object({
  productId: z.number().int().positive(),
  variantColor: z.string().trim().max(120),
  moment: z
    .string()
    .trim()
    .min(1, "Momen wajib dipilih.")
    .max(120, "Momen terlalu panjang."),
  isNeedPreview: z.boolean(),
  engraving: engravingDesignSchema.nullable(),
  productionSpeed: z.string().trim().min(1).max(100),
  grafirOption: z.string().trim().min(1).max(100),
  courierId: z.string().trim().min(1, "Kurir wajib dipilih.").max(100),
  paymentMethod: z.string().trim().min(1).max(100),
  photos: z
    .array(checkoutPhotoUrlSchema)
    .min(
      siteConfig.minOrderPhotos,
      `Minimal upload ${siteConfig.minOrderPhotos} foto kenangan.`,
    )
    .max(
      siteConfig.maxOrderPhotos,
      `Maksimal ${siteConfig.maxOrderPhotos} foto.`,
    ),
  shipping: checkoutShippingSchema,
}).superRefine((value, ctx) => {
  if (value.grafirOption === "grafir" && !value.engraving) {
    ctx.addIssue({
      code: "custom",
      path: ["engraving"],
      message: "Desain ukiran wajib diisi.",
    });
  }
});

export const orderHistoryQuerySchema = z.object({
  codes: z.array(z.string().trim().min(1).max(80)).max(30),
});

export const confirmPaymentSchema = z.object({
  code: z.string().trim().min(1).max(80),
  phone: z.string().trim().min(6).max(30),
});

export const deleteOrderSchema = z.object({
  code: z.string().trim().min(1).max(80),
  phone: z.string().trim().min(6).max(30),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type OrderHistoryQuery = z.infer<typeof orderHistoryQuerySchema>;
