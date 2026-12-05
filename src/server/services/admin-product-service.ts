import "server-only";

import { TRPCError } from "@trpc/server";

import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import type {
  ProductCreateInput,
  ProductUpdateInput,
} from "@/lib/zod/product";
import { adminProductRepository } from "@/server/repositories/admin-product-repository";

function toNullable(value: string): string | null {
  const trimmed = value.trim();

  return trimmed.length > 0 ? trimmed : null;
}

function assertUniqueColorCodes(input: ProductCreateInput): void {
  const codes = input.colors.map((color) => color.code.toLowerCase());

  if (new Set(codes).size !== codes.length) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Kode warna tidak boleh duplikat dalam satu produk.",
    });
  }
}

function buildLegacyData(
  id: number,
  input: ProductCreateInput,
  previous?: unknown,
): Prisma.InputJsonValue {
  const previousData =
    previous && typeof previous === "object" && !Array.isArray(previous)
      ? (previous as Record<string, unknown>)
      : {};

  return {
    ...previousData,
    id,
    name: input.name,
    titleFormatted: input.titleFormatted,
    badge: input.badge,
    tag: input.tag,
    desc: input.description,
    price: input.price,
    normalPrice: input.normalPrice,
    imageUrl: input.imageUrl,
    lineupUrl: input.lineupUrl,
    material: input.material,
    capacity: input.capacity,
    charger: input.charger,
    leadTime: input.leadTime,
    features: input.features,
    colors: input.colors.map((color) => ({
      id: color.code,
      name: color.name,
      label: color.label,
      hex: color.hex,
      borderHex: color.borderHex,
      tone: color.tone,
      desc: color.description,
      img: color.imageUrl,
    })),
  };
}

function productColumns(input: ProductCreateInput) {
  return {
    name: input.name,
    title_formatted: toNullable(input.titleFormatted),
    badge: toNullable(input.badge),
    tag: toNullable(input.tag),
    description: toNullable(input.description),
    price: input.price,
    normal_price: input.normalPrice,
    image_url: toNullable(input.imageUrl),
    lineup_url: toNullable(input.lineupUrl),
    material: toNullable(input.material),
    capacity: toNullable(input.capacity),
    charger: toNullable(input.charger),
    lead_time: toNullable(input.leadTime),
  };
}

export class AdminProductService {
  async getProducts() {
    return adminProductRepository.findAll();
  }

  async getProduct(id: number) {
    return adminProductRepository.findById(id);
  }

  async createProduct(input: ProductCreateInput): Promise<{ id: number }> {
    assertUniqueColorCodes(input);

    const id = await prisma.$transaction(async (tx) => {
      const aggregate = await tx.products.aggregate({
        _max: { id: true },
      });
      const nextId = (aggregate._max.id ?? BigInt(0)) + BigInt(1);
      const now = new Date();

      await tx.products.create({
        data: {
          id: nextId,
          ...productColumns(input),
          data: buildLegacyData(Number(nextId), input),
          created_at: now,
          updated_at: now,
          product_features: {
            create: input.features.map((label, index) => ({
              label,
              sort_order: index,
            })),
          },
          product_colors: {
            create: input.colors.map((color, index) => ({
              code: color.code,
              name: color.name,
              label: toNullable(color.label),
              hex: color.hex,
              border_hex: toNullable(color.borderHex),
              tone: toNullable(color.tone),
              description: toNullable(color.description),
              image_url: toNullable(color.imageUrl),
              sort_order: index,
            })),
          },
        },
      });

      return Number(nextId);
    });

    return { id };
  }

  async updateProduct(
    input: ProductUpdateInput,
  ): Promise<{ id: number }> {
    assertUniqueColorCodes(input);

    const productId = BigInt(input.id);

    await prisma.$transaction(async (tx) => {
      const existing = await tx.products.findUnique({
        where: { id: productId },
        select: { data: true },
      });

      if (!existing) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Produk tidak ditemukan.",
        });
      }

      await tx.products.update({
        where: { id: productId },
        data: {
          ...productColumns(input),
          data: buildLegacyData(input.id, input, existing.data),
          updated_at: new Date(),
          product_features: {
            deleteMany: {},
            create: input.features.map((label, index) => ({
              label,
              sort_order: index,
            })),
          },
          product_colors: {
            deleteMany: {},
            create: input.colors.map((color, index) => ({
              code: color.code,
              name: color.name,
              label: toNullable(color.label),
              hex: color.hex,
              border_hex: toNullable(color.borderHex),
              tone: toNullable(color.tone),
              description: toNullable(color.description),
              image_url: toNullable(color.imageUrl),
              sort_order: index,
            })),
          },
        },
      });
    });

    return { id: input.id };
  }

  async deleteProduct(id: number): Promise<{ id: number }> {
    const productId = BigInt(id);

    await prisma.$transaction(async (tx) => {
      const existing = await tx.products.findUnique({
        where: { id: productId },
        select: { id: true },
      });

      if (!existing) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Produk tidak ditemukan.",
        });
      }

      await tx.products.delete({ where: { id: productId } });
    });

    return { id };
  }
}

export const adminProductService = new AdminProductService();
