import { z } from "zod";

import { shippingZoneIds } from "@/lib/config/shipping";

export const shippingRateSchema = z
  .object({
    id: z.enum(shippingZoneIds),
    minCost: z.number().int().min(0).max(10_000_000),
    maxCost: z.number().int().min(0).max(10_000_000),
  })
  .refine((value) => value.maxCost >= value.minCost, {
    message: "Harga maksimal harus lebih besar atau sama dengan harga minimal.",
    path: ["maxCost"],
  });

export const shippingRatesUpdateSchema = z.object({
  rates: z.array(shippingRateSchema).min(1).max(50),
});

export type ShippingRatesUpdateInput = z.infer<
  typeof shippingRatesUpdateSchema
>;
