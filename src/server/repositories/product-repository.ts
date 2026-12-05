import "server-only";

import { prisma } from "@/lib/db";
import type { Product, ProductColor } from "@/types/product";

const productInclude = {
  product_features: { orderBy: { sort_order: "asc" as const } },
  product_colors: { orderBy: { sort_order: "asc" as const } },
};

async function fetchProducts() {
  return prisma.products.findMany({
    orderBy: { id: "asc" },
    include: productInclude,
  });
}

type ProductRow = Awaited<ReturnType<typeof fetchProducts>>[number];

function mapProduct(row: ProductRow): Product {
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

export class ProductRepository {
  async findAllWithDetails(): Promise<Product[]> {
    const rows = await fetchProducts();

    return rows.map(mapProduct);
  }

  async findById(id: number): Promise<Product | null> {
    const row = await prisma.products.findUnique({
      where: { id: BigInt(id) },
      include: productInclude,
    });

    return row ? mapProduct(row) : null;
  }
}

export const productRepository = new ProductRepository();
