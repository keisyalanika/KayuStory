import "server-only";

import { prisma } from "@/lib/db";
import type { AdminProduct, ProductColor } from "@/types/product";

async function fetchProductRows() {
  return prisma.products.findMany({
    orderBy: { id: "asc" },
    include: {
      product_features: { orderBy: { sort_order: "asc" } },
      product_colors: { orderBy: { sort_order: "asc" } },
    },
  });
}

type ProductRow = Awaited<ReturnType<typeof fetchProductRows>>[number];

function mapProduct(row: ProductRow): AdminProduct {
  return {
    id: Number(row.id),
    name: row.name ?? "",
    titleFormatted: row.title_formatted ?? "",
    badge: row.badge ?? "",
    tag: row.tag ?? "",
    description: row.description ?? "",
    price: row.price,
    normalPrice: row.normal_price,
    imageUrl: row.image_url ?? "",
    lineupUrl: row.lineup_url,
    material: row.material ?? "",
    capacity: row.capacity ?? "",
    charger: row.charger ?? "",
    leadTime: row.lead_time ?? "",
    createdAt: row.created_at?.toISOString() ?? "",
    updatedAt: row.updated_at?.toISOString() ?? "",
    features: row.product_features.map((feature) => feature.label),
    colors: row.product_colors.map(
      (color): ProductColor => ({
        id: color.code,
        name: color.name,
        label: color.label ?? color.name,
        hex: color.hex,
        borderHex: color.border_hex,
        tone: color.tone ?? "",
        description: color.description ?? "",
        imageUrl: color.image_url,
      }),
    ),
  };
}

export class AdminProductRepository {
  async findAll(): Promise<AdminProduct[]> {
    const rows = await fetchProductRows();

    return rows.map(mapProduct);
  }

  async findById(id: number): Promise<AdminProduct | null> {
    const rows = await prisma.products.findMany({
      where: { id: BigInt(id) },
      include: {
        product_features: { orderBy: { sort_order: "asc" } },
        product_colors: { orderBy: { sort_order: "asc" } },
      },
    });

    return rows[0] ? mapProduct(rows[0]) : null;
  }
}

export const adminProductRepository = new AdminProductRepository();
