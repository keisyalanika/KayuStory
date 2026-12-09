import { z } from "zod";

export const saveResiSchema = z.object({
  orderId: z.string().trim().min(1).max(255),
  resi: z
    .string()
    .trim()
    .min(1, "Nomor resi wajib diisi.")
    .max(80, "Nomor resi terlalu panjang."),
});

export const moveOrderSchema = z.object({
  orderId: z.string().trim().min(1).max(255),
  targetColumn: z.enum([
    "masuk",
    "dikerjakan",
    "review",
    "dikirim",
    "selesai",
  ]),
  previewVideoUrl: z.string().trim().max(500).optional(),
});

export type SaveResiInput = z.infer<typeof saveResiSchema>;
export type MoveOrderInput = z.infer<typeof moveOrderSchema>;
