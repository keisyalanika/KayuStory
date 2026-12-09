import { NextResponse } from "next/server";

import {
  RegionInputError,
  getDistricts,
  getProvinces,
  getRegencies,
  getVillages,
} from "@/server/services/region-service";

export const runtime = "nodejs";

const CACHE_CONTROL =
  "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=604800";

function cachedJson(data: unknown, status = 200) {
  return NextResponse.json(
    { data },
    {
      status,
      headers: { "Cache-Control": CACHE_CONTROL },
    },
  );
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const level = searchParams.get("level");
  const parent = searchParams.get("parent") ?? "";

  try {
    switch (level) {
      case "provinces":
        return cachedJson(await getProvinces());
      case "regencies":
        return cachedJson(await getRegencies(parent));
      case "districts":
        return cachedJson(await getDistricts(parent));
      case "villages":
        return cachedJson(await getVillages(parent));
      default:
        return NextResponse.json(
          { error: "Level wilayah tidak dikenal." },
          { status: 400 },
        );
    }
  } catch (error) {
    if (error instanceof RegionInputError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    console.error("Gagal memuat data wilayah:", error);

    return NextResponse.json(
      { error: "Gagal memuat data wilayah. Silakan coba lagi." },
      { status: 502 },
    );
  }
}
