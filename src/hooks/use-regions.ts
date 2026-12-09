"use client";

import { useQuery } from "@tanstack/react-query";

import type { RegionItem, VillageItem } from "@/types/region";

type RegionResponse<T> = {
  data?: T[];
  error?: string;
};

async function fetchRegions<T>(
  level: "provinces" | "regencies" | "districts" | "villages",
  parent?: string,
): Promise<T[]> {
  const params = new URLSearchParams({ level });

  if (parent) {
    params.set("parent", parent);
  }

  const response = await fetch(`/api/regions?${params.toString()}`);
  const payload = (await response
    .json()
    .catch(() => null)) as RegionResponse<T> | null;

  if (!response.ok) {
    throw new Error(payload?.error ?? "Gagal memuat data wilayah.");
  }

  return payload?.data ?? [];
}

export function useProvinces() {
  return useQuery({
    queryKey: ["regions", "provinces"],
    queryFn: () => fetchRegions<RegionItem>("provinces"),
    staleTime: Infinity,
  });
}

export function useRegencies(provinceCode: string) {
  return useQuery({
    queryKey: ["regions", "regencies", provinceCode],
    queryFn: () => fetchRegions<RegionItem>("regencies", provinceCode),
    enabled: Boolean(provinceCode),
    staleTime: Infinity,
  });
}

export function useDistricts(regencyCode: string) {
  return useQuery({
    queryKey: ["regions", "districts", regencyCode],
    queryFn: () => fetchRegions<RegionItem>("districts", regencyCode),
    enabled: Boolean(regencyCode),
    staleTime: Infinity,
  });
}

export function useVillages(districtCode: string) {
  return useQuery({
    queryKey: ["regions", "villages", districtCode],
    queryFn: () => fetchRegions<VillageItem>("villages", districtCode),
    enabled: Boolean(districtCode),
    staleTime: Infinity,
  });
}
