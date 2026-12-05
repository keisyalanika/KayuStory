import { z } from "zod";

export const trackOrderSchema = z.object({
  code: z
    .string()
    .trim()
    .min(1, "Masukkan kode pesanan terlebih dahulu.")
    .max(80, "Kode pesanan terlalu panjang."),
});

export type TrackOrderInput = z.infer<typeof trackOrderSchema>;
