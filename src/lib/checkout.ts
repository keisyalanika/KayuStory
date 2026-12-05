import { siteConfig } from "@/lib/config/site";
import type { Product } from "@/types/product";
import type { Courier, GrafirOption, ProductionSpeed } from "@/types/site";

export function isPremiumProduct(product: Product): boolean {
  return /premium/i.test(`${product.name} ${product.titleFormatted}`);
}

export function getCourier(courierId: string): Courier {
  return (
    siteConfig.couriers.find((courier) => courier.id === courierId) ??
    siteConfig.couriers[0]
  );
}

export function getProductionSpeed(speedId: string): ProductionSpeed {
  return (
    siteConfig.productionSpeeds.find((speed) => speed.id === speedId) ??
    siteConfig.productionSpeeds[0]
  );
}

export function getGrafirOption(grafirId: string): GrafirOption {
  return (
    siteConfig.grafirOptions.find((option) => option.id === grafirId) ??
    siteConfig.grafirOptions[0]
  );
}

export function calculateTotals(
  product: Product,
  options: {
    productionSpeed: string;
    grafirOption: string;
    includeCard: boolean;
    courierId: string;
  },
) {
  const premium = isPremiumProduct(product);
  const speed = getProductionSpeed(options.productionSpeed);
  const grafir = getGrafirOption(options.grafirOption);
  const courier = getCourier(options.courierId);
  const grafirCost =
    premium && grafir.id !== "tanpa" ? grafir.cost : 0;
  const cardCost = options.includeCard ? siteConfig.cardPrice : 0;
  const speedCost = speed.cost;
  const ongkir = courier.price;

  return {
    premium,
    speed,
    grafir,
    courier,
    subtotal: product.price,
    speedCost,
    grafirCost,
    cardCost,
    ongkir,
    total:
      product.price + speedCost + grafirCost + cardCost + ongkir,
  };
}
