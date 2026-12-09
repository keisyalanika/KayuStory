import "server-only";

import {
  defaultShippingRates,
  getShippingZone,
  shippingZones,
  type ShippingRates,
  type ShippingZoneId,
} from "@/lib/config/shipping";
import { prisma } from "@/lib/db";
import type { ShippingRateRow } from "@/types/shipping";

export class ShippingRateService {
  async getRates(): Promise<ShippingRates> {
    const rows = await prisma.shipping_zones.findMany();
    const rates: ShippingRates = { ...defaultShippingRates };

    for (const row of rows) {
      if (row.id in rates) {
        rates[row.id as ShippingZoneId] = {
          minCost: row.min_cost,
          maxCost: row.max_cost,
        };
      }
    }

    return rates;
  }

  async list(): Promise<ShippingRateRow[]> {
    const rates = await this.getRates();

    return [...shippingZones]
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((zone) => ({
        id: zone.id,
        label: zone.label,
        minCost: rates[zone.id].minCost,
        maxCost: rates[zone.id].maxCost,
      }));
  }

  async update(
    updates: Array<{
      id: ShippingZoneId;
      minCost: number;
      maxCost: number;
    }>,
  ): Promise<ShippingRateRow[]> {
    await prisma.$transaction(
      updates.map((update) => {
        const zone = getShippingZone(update.id);
        const minCost = update.minCost;
        const maxCost =
          zone.kind === "fixed" ? update.minCost : update.maxCost;

        return prisma.shipping_zones.upsert({
          where: { id: zone.id },
          update: {
            label: zone.label,
            min_cost: minCost,
            max_cost: maxCost,
            sort_order: zone.sortOrder,
          },
          create: {
            id: zone.id,
            label: zone.label,
            min_cost: minCost,
            max_cost: maxCost,
            sort_order: zone.sortOrder,
          },
        });
      }),
    );

    return this.list();
  }
}

export const shippingRateService = new ShippingRateService();
