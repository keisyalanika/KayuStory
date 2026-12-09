"use client";

import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "@/lib/api/trpc";
import {
  defaultShippingRates,
  type ShippingRates,
  type ShippingZoneId,
} from "@/lib/config/shipping";

export function useShippingRates(): ShippingRates {
  const trpc = useTRPC();
  const query = useQuery({
    ...trpc.shipping.rates.queryOptions(),
    staleTime: 60_000,
  });
  const rates: ShippingRates = { ...defaultShippingRates };

  for (const row of query.data ?? []) {
    rates[row.id as ShippingZoneId] = {
      minCost: row.minCost,
      maxCost: row.maxCost,
    };
  }

  return rates;
}
