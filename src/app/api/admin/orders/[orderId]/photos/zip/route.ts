import { readFile } from "node:fs/promises";
import path from "node:path";

import JSZip from "jszip";
import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";

const publicRoot = path.resolve(process.cwd(), "public");

function extensionFromContentType(
  contentType: string | null,
  fallback: string,
): string {
  if (!contentType) {
    return fallback;
  }

  if (contentType.includes("png")) {
    return "png";
  }

  if (contentType.includes("webp")) {
    return "webp";
  }

  if (contentType.includes("jpeg") || contentType.includes("jpg")) {
    return "jpg";
  }

  return fallback;
}

async function loadPhoto(
  photo: string,
): Promise<{ buffer: Buffer; extension: string } | null> {
  if (photo.startsWith("https://res.cloudinary.com/")) {
    try {
      const response = await fetch(photo, {
        cache: "no-store",
        signal: AbortSignal.timeout(20_000),
      });

      if (!response.ok) {
        return null;
      }

      return {
        buffer: Buffer.from(await response.arrayBuffer()),
        extension: extensionFromContentType(
          response.headers.get("content-type"),
          "jpg",
        ),
      };
    } catch {
      return null;
    }
  }

  if (photo.startsWith("/")) {
    try {
      const relativePath = photo.replace(/^\/+/, "");
      const filePath = path.resolve(publicRoot, relativePath);

      if (!filePath.startsWith(publicRoot + path.sep)) {
        return null;
      }

      const extension =
        path.extname(filePath).replace(".", "").toLowerCase() || "jpg";

      return {
        buffer: await readFile(filePath),
        extension,
      };
    } catch {
      return null;
    }
  }

  return null;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ orderId: string }> },
) {
  const session = await auth();

  if (!session?.user || session.user.role !== "admin") {
    return NextResponse.json(
      { error: "Sesi admin tidak valid." },
      { status: 401 },
    );
  }

  const { orderId } = await params;
  const order = await prisma.orders.findUnique({
    where: { id: orderId },
    include: {
      order_photos: { orderBy: { sort_order: "asc" } },
    },
  });

  if (!order) {
    return NextResponse.json(
      { error: "Pesanan tidak ditemukan." },
      { status: 404 },
    );
  }

  const allPhotos = order.order_photos
    .map((photo) => photo.path)
    .filter((photo) => photo.trim().length > 0);
  const uploadedPhotos = allPhotos.filter((photo) =>
    photo.startsWith("https://res.cloudinary.com/"),
  );
  const photos =
    uploadedPhotos.length > 0 ? uploadedPhotos : allPhotos;

  if (photos.length === 0) {
    return NextResponse.json(
      { error: "Pesanan ini belum memiliki foto." },
      { status: 404 },
    );
  }

  const zip = new JSZip();
  const failures: string[] = [];
  const results = await Promise.all(
    photos.map(async (photo, index) => ({
      index,
      photo,
      loaded: await loadPhoto(photo),
    })),
  );

  for (const result of results) {
    if (!result.loaded) {
      failures.push(`${result.index + 1}. ${result.photo}`);
      continue;
    }

    const filename = `${String(result.index + 1).padStart(2, "0")}.${
      result.loaded.extension
    }`;

    zip.file(filename, result.loaded.buffer, { compression: "STORE" });
  }

  zip.file(
    "README.txt",
    [
      `Pesanan: ${order.id}`,
      `Produk: ${order.product_name ?? "-"}`,
      `Pelanggan: ${order.customer_name ?? "-"}`,
      `Jumlah foto: ${photos.length - failures.length}`,
      `Sumber: ${
        uploadedPhotos.length > 0 ? "upload pelanggan" : "foto default"
      }`,
      `Diunduh: ${new Date().toISOString()}`,
    ].join("\n"),
    { compression: "STORE" },
  );

  if (failures.length > 0) {
    zip.file(
      "GAGAL_DIUNDUH.txt",
      [`Foto yang gagal diunduh (${failures.length}):`, ...failures].join("\n"),
      { compression: "STORE" },
    );
  }

  const buffer = await zip.generateAsync({
    type: "nodebuffer",
    compression: "STORE",
  });
  const body = new Uint8Array(buffer);

  return new NextResponse(body, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="kayustory-${order.id}-foto.zip"`,
      "Content-Length": String(body.byteLength),
      "Cache-Control": "no-store",
    },
  });
}
