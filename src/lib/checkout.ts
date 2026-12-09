import { siteConfig } from "@/lib/config/site";
import { resolveShippingQuote, type ShippingRates } from "@/lib/config/shipping";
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
    courierId: string;
    shipping: { provinceCode: string; cityCode: string };
    shippingRates?: Partial<ShippingRates>;
  },
) {
  const premium = isPremiumProduct(product);
  const speed = getProductionSpeed(options.productionSpeed);
  const grafir = getGrafirOption(options.grafirOption);
  const courier = getCourier(options.courierId);
  const grafirCost = grafir.id !== "tanpa" ? grafir.cost : 0;
  const insuranceCost = siteConfig.packagingInsurancePrice;
  const speedCost = speed.cost;
  const shippingQuote = resolveShippingQuote(
    options.shipping,
    options.shippingRates,
  );
  const ongkir = shippingQuote?.cost ?? 0;

  return {
    premium,
    speed,
    grafir,
    courier,
    shippingQuote,
    subtotal: product.price,
    speedCost,
    grafirCost,
    insuranceCost,
    ongkir,
    total:
      product.price + speedCost + grafirCost + insuranceCost + ongkir,
  };
}
