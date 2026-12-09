import type { ShippingZoneId } from "@/lib/config/shipping";

export type ShippingRateRow = {
  id: ShippingZoneId;
  label: string;
  minCost: number;
  maxCost: number;
};
