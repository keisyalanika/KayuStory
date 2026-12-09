import "server-only";

import postalCodes from "@/server/data/wilayah-kodepos.json";
import type { RegionItem, VillageItem } from "@/types/region";

export type { RegionItem, VillageItem } from "@/types/region";

export class RegionInputError extends Error {}

const WILAYAH_BASE_URL = "https://wilayah.id/api";
const REVALIDATE_SECONDS = 60 * 60 * 24 * 30;

const postalCodeMap = postalCodes as Record<string, string>;

type WilayahResponse<T> = {
  data?: T[];
};

async function fetchWilayah<T>(path: string): Promise<T[]> {
  const response = await fetch(`${WILAYAH_BASE_URL}/${path}`, {
    headers: { accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`Wilayah API gagal (${response.status}).`);
  }

  const payload = (await response.json()) as WilayahResponse<T>;

  return payload.data ?? [];
}

const provincePattern = /^\d{2}$/;
const regencyPattern = /^\d{2}\.\d{2}$/;
const districtPattern = /^\d{2}\.\d{2}\.\d{2}$/;

export function isProvinceCode(value: string): boolean {
  return provincePattern.test(value);
}

export function isRegencyCode(value: string): boolean {
  return regencyPattern.test(value);
}

export function isDistrictCode(value: string): boolean {
  return districtPattern.test(value);
}

export async function getProvinces(): Promise<RegionItem[]> {
  const items = await fetchWilayah<RegionItem>("provinces.json");

  return items.map((item) => ({ code: item.code, name: item.name.trim() }));
}

export async function getRegencies(provinceCode: string): Promise<RegionItem[]> {
  if (!isProvinceCode(provinceCode)) {
    throw new RegionInputError("Kode provinsi tidak valid.");
  }

  const items = await fetchWilayah<RegionItem>(
    `regencies/${provinceCode}.json`,
  );

  return items.map((item) => ({ code: item.code, name: item.name.trim() }));
}

export async function getDistricts(regencyCode: string): Promise<RegionItem[]> {
  if (!isRegencyCode(regencyCode)) {
    throw new RegionInputError("Kode kabupaten/kota tidak valid.");
  }

  const items = await fetchWilayah<RegionItem>(
    `districts/${regencyCode}.json`,
  );

  return items.map((item) => ({ code: item.code, name: item.name.trim() }));
}

export async function getVillages(districtCode: string): Promise<VillageItem[]> {
  if (!isDistrictCode(districtCode)) {
    throw new RegionInputError("Kode kecamatan tidak valid.");
  }

  const items = await fetchWilayah<RegionItem>(
    `villages/${districtCode}.json`,
  );

  return items.map((item) => ({
    code: item.code,
    name: item.name.trim(),
    postalCode: postalCodeMap[item.code] ?? null,
  }));
}
