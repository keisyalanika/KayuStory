import rawCoordinates from "@/lib/data/regency-coordinates.json";

export type ShippingRegion = {
  provinceCode: string;
  cityCode: string;
};

export type ShippingQuote = {
  id: ShippingZoneId;
  label: string;
  cost: number;
  distanceKm?: number;
};

export type ShippingZoneId =
  | "jabodetabek"
  | "jawa-barat"
  | "bali-jatim"
  | "sumatera"
  | "sulawesi"
  | "kalimantan"
  | "papua"
  | "lainnya";

export type ShippingRate = {
  minCost: number;
  maxCost: number;
};

export type ShippingRates = Record<ShippingZoneId, ShippingRate>;

export type ShippingZoneConfig = {
  id: ShippingZoneId;
  label: string;
  kind: "fixed" | "distance";
  sortOrder: number;
  defaultRate: ShippingRate;
};

export const shippingZones: ShippingZoneConfig[] = [
  {
    id: "jabodetabek",
    label: "Jabodetabek",
    kind: "fixed",
    sortOrder: 1,
    defaultRate: { minCost: 15000, maxCost: 15000 },
  },
  {
    id: "jawa-barat",
    label: "Jawa Barat",
    kind: "fixed",
    sortOrder: 2,
    defaultRate: { minCost: 25000, maxCost: 25000 },
  },
  {
    id: "bali-jatim",
    label: "Bali & Jawa Timur",
    kind: "fixed",
    sortOrder: 3,
    defaultRate: { minCost: 35000, maxCost: 35000 },
  },
  {
    id: "sumatera",
    label: "Sumatera",
    kind: "fixed",
    sortOrder: 4,
    defaultRate: { minCost: 55000, maxCost: 55000 },
  },
  {
    id: "sulawesi",
    label: "Sulawesi",
    kind: "distance",
    sortOrder: 5,
    defaultRate: { minCost: 65000, maxCost: 80000 },
  },
  {
    id: "kalimantan",
    label: "Kalimantan",
    kind: "distance",
    sortOrder: 6,
    defaultRate: { minCost: 75000, maxCost: 90000 },
  },
  {
    id: "papua",
    label: "Papua",
    kind: "fixed",
    sortOrder: 7,
    defaultRate: { minCost: 125000, maxCost: 125000 },
  },
  {
    id: "lainnya",
    label: "Lainnya",
    kind: "fixed",
    sortOrder: 8,
    defaultRate: { minCost: 55000, maxCost: 55000 },
  },
];

export const defaultShippingRates: ShippingRates = shippingZones.reduce(
  (rates, zone) => {
    rates[zone.id] = { ...zone.defaultRate };

    return rates;
  },
  {} as ShippingRates,
);

export const shippingZoneIds = shippingZones.map((zone) => zone.id) as [
  ShippingZoneId,
  ...ShippingZoneId[],
];

export function getShippingZone(id: ShippingZoneId): ShippingZoneConfig {
  return (
    shippingZones.find((zone) => zone.id === id) ?? shippingZones[0]
  );
}

export function resolveShippingRate(
  rates: Partial<ShippingRates> | undefined,
  id: ShippingZoneId,
): ShippingRate {
  return rates?.[id] ?? defaultShippingRates[id];
}

type CoordinateMap = Record<string, [number, number]>;

const regencyCoordinates = rawCoordinates as unknown as CoordinateMap;

// Titik asal pengiriman: Jakarta.
const ORIGIN = { lat: -6.1754, lng: 106.8272 };

const JABODETABEK_REGENCIES = new Set([
  "32.01", // Kabupaten Bogor
  "32.16", // Kabupaten Bekasi
  "32.71", // Kota Bogor
  "32.75", // Kota Bekasi
  "32.76", // Kota Depok
  "36.03", // Kabupaten Tangerang
  "36.71", // Kota Tangerang
  "36.74", // Kota Tangerang Selatan
]);

const SUMATERA_PROVINCES = new Set([
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "21",
]);

const SULAWESI_PROVINCES = new Set(["71", "72", "73", "74", "75", "76"]);

const KALIMANTAN_PROVINCES = new Set(["61", "62", "63", "64", "65"]);

const PAPUA_PROVINCES = new Set(["91", "92", "93", "94", "95", "96"]);

const SULAWESI_DISTANCE = { min: 1400, max: 2300 };
const KALIMANTAN_DISTANCE = { min: 600, max: 1600 };

function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) ** 2;

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function roundToFiveThousand(value: number): number {
  return Math.round(value / 5000) * 5000;
}

function fixedQuote(
  id: ShippingZoneId,
  label: string,
  cost: number,
): ShippingQuote {
  return { id, label, cost };
}

function distanceQuote(
  id: ShippingZoneId,
  label: string,
  cityCode: string,
  range: { min: number; max: number },
  rate: ShippingRate,
): ShippingQuote {
  const coordinates = regencyCoordinates[cityCode];

  if (!coordinates) {
    return fixedQuote(
      id,
      label,
      roundToFiveThousand((rate.minCost + rate.maxCost) / 2),
    );
  }

  const distanceKm = haversineKm(
    ORIGIN.lat,
    ORIGIN.lng,
    coordinates[0],
    coordinates[1],
  );
  const span = range.max - range.min;
  const ratio = span > 0 ? (distanceKm - range.min) / span : 0.5;
  const clamped = Math.min(1, Math.max(0, ratio));
  const cost = Math.min(
    rate.maxCost,
    Math.max(
      rate.minCost,
      roundToFiveThousand(rate.minCost + clamped * (rate.maxCost - rate.minCost)),
    ),
  );

  return {
    id,
    label,
    cost,
    distanceKm: Math.round(distanceKm),
  };
}

export function resolveShippingQuote(
  region: ShippingRegion,
  rates?: Partial<ShippingRates>,
): ShippingQuote | null {
  const provinceCode = region.provinceCode?.trim();
  const cityCode = region.cityCode?.trim();

  if (!provinceCode || !cityCode) {
    return null;
  }

  if (!cityCode.startsWith(`${provinceCode}.`)) {
    return null;
  }

  if (provinceCode === "31") {
    const zone = getShippingZone("jabodetabek");

    return fixedQuote(zone.id, zone.label, resolveShippingRate(rates, zone.id).minCost);
  }

  if (provinceCode === "32") {
    const zone = getShippingZone(
      JABODETABEK_REGENCIES.has(cityCode) ? "jabodetabek" : "jawa-barat",
    );

    return fixedQuote(zone.id, zone.label, resolveShippingRate(rates, zone.id).minCost);
  }

  if (provinceCode === "36" && JABODETABEK_REGENCIES.has(cityCode)) {
    const zone = getShippingZone("jabodetabek");

    return fixedQuote(zone.id, zone.label, resolveShippingRate(rates, zone.id).minCost);
  }

  if (provinceCode === "51" || provinceCode === "35") {
    const zone = getShippingZone("bali-jatim");

    return fixedQuote(zone.id, zone.label, resolveShippingRate(rates, zone.id).minCost);
  }

  if (SUMATERA_PROVINCES.has(provinceCode)) {
    const zone = getShippingZone("sumatera");

    return fixedQuote(zone.id, zone.label, resolveShippingRate(rates, zone.id).minCost);
  }

  if (SULAWESI_PROVINCES.has(provinceCode)) {
    const zone = getShippingZone("sulawesi");

    return distanceQuote(
      zone.id,
      zone.label,
      cityCode,
      SULAWESI_DISTANCE,
      resolveShippingRate(rates, zone.id),
    );
  }

  if (KALIMANTAN_PROVINCES.has(provinceCode)) {
    const zone = getShippingZone("kalimantan");

    return distanceQuote(
      zone.id,
      zone.label,
      cityCode,
      KALIMANTAN_DISTANCE,
      resolveShippingRate(rates, zone.id),
    );
  }

  if (PAPUA_PROVINCES.has(provinceCode)) {
    const zone = getShippingZone("papua");

    return fixedQuote(zone.id, zone.label, resolveShippingRate(rates, zone.id).minCost);
  }

  const zone = getShippingZone("lainnya");

  return fixedQuote(zone.id, zone.label, resolveShippingRate(rates, zone.id).minCost);
}
