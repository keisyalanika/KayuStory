import "server-only";

import { TRPCError } from "@trpc/server";

import { Prisma } from "@/generated/prisma/client";
import { midtransPaymentMethod } from "@/lib/config/payment";
import { siteConfig } from "@/lib/config/site";
import { prisma } from "@/lib/db";
import { isMidtransFullyConfigured } from "@/lib/midtrans";
import { formatDate, formatDateTime } from "@/lib/utils";
import type { CheckoutInput } from "@/lib/zod/checkout";
import { productRepository } from "@/server/repositories/product-repository";
import type { HistoryOrder } from "@/types/order";

function normalizePhone(value: string | null): string {
  return (value ?? "").replace(/\D/g, "");
}

function isPremiumProduct(name: string, title: string): boolean {
  return /premium/i.test(`${name} ${title}`);
}

function findCourier(courierId: string) {
  const courier = siteConfig.couriers.find((item) => item.id === courierId);

  if (!courier) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Kurir yang dipilih tidak ditemukan.",
    });
  }

  return courier;
}

function findSpeed(speedId: string) {
  return (
    siteConfig.productionSpeeds.find((item) => item.id === speedId) ??
    siteConfig.productionSpeeds[0]
  );
}

function findGrafir(grafirId: string) {
  return (
    siteConfig.grafirOptions.find((item) => item.id === grafirId) ??
    siteConfig.grafirOptions[0]
  );
}

function buildAddress(shipping: CheckoutInput["shipping"]): string {
  return [
    shipping.street,
    `Kel. ${shipping.subdistrict}`,
    `Kec. ${shipping.district}`,
    shipping.city,
    shipping.province,
    shipping.postalCode,
    `(Patokan: ${shipping.benchmark})`,
  ]
    .filter((part) => part.length > 0)
    .join(", ");
}

async function nextOrderId(tx: Prisma.TransactionClient): Promise<string> {
  const rows = await tx.$queryRaw<{ maxId: bigint | number | null }[]>`
    SELECT MAX(CAST(SUBSTRING(id FROM 5) AS BIGINT)) AS "maxId"
    FROM orders
    WHERE id LIKE 'KSG-%'
  `;

  const current = Number(rows[0]?.maxId ?? 143);
  const next = current + 1;

  return `KSG-${String(next).padStart(4, "0")}`;
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  );
}

export class OrderCheckoutService {
  async create(input: CheckoutInput): Promise<{
    id: string;
    total: number;
    productName: string;
    status: string;
  }> {
    const product = await productRepository.findById(input.productId);

    if (!product) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Produk yang dipilih tidak ditemukan.",
      });
    }

    if (
      ![...siteConfig.paymentMethods, midtransPaymentMethod].includes(
        input.paymentMethod,
      )
    ) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Metode pembayaran tidak valid.",
      });
    }

    const premium = isPremiumProduct(product.name, product.titleFormatted);
    const speed = findSpeed(input.productionSpeed);
    const grafir = findGrafir(input.grafirOption);
    const courier = findCourier(input.courierId);
    const noGrafirLabel =
      siteConfig.grafirOptions.find((item) => item.id === "tanpa")?.label ??
      "Tanpa Grafir / Polos";
    const useGrafir = premium && grafir.id !== "tanpa";
    const grafirCost = useGrafir ? grafir.cost : 0;
    const cardCost = input.includeCard ? siteConfig.cardPrice : 0;
    const total = product.price + speed.cost + grafirCost + cardCost + courier.price;

    const variantColor = premium
      ? "Pine Wood"
      : input.variantColor || product.colors[0]?.name || "Brown Oak";
    const customText = useGrafir ? input.customText : noGrafirLabel;
    const grafirLabel = premium ? grafir.label : noGrafirLabel;

    const finalPhotos = input.photos.slice(0, 16);
    const shipping = input.shipping;
    const address = buildAddress(shipping);
    const now = new Date();

    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        return await prisma.$transaction(async (tx) => {
          const id = await nextOrderId(tx);
          const sheetRow = Number(id.replace("KSG-", ""));
          const driveFolder = `/${id}/16-foto-upload/`;
          const dateLabel = formatDate(now);

          const legacyData: Prisma.InputJsonValue = {
            id,
            name: shipping.name,
            phone: shipping.phone,
            address,
            street: shipping.street,
            benchmark: shipping.benchmark,
            province: shipping.province,
            city: shipping.city,
            district: shipping.district,
            subdistrict: shipping.subdistrict,
            postalCode: shipping.postalCode,
            courierNote: shipping.courierNote,
            product: product.name,
            variantColor,
            moment: input.moment,
            customText,
            productionSpeed: speed.label,
            productionSpeedCost: speed.cost,
            grafirOption: grafirLabel,
            grafirCost,
            card: input.includeCard,
            cardMsg: input.includeCard ? input.cardMessage : "",
            price: product.price,
            ongkir: courier.price,
            courier: courier.name,
            total,
            status: "Menunggu Bayar",
            date: dateLabel,
            photoUrl: finalPhotos[0] ?? "",
            draftUrl: null,
            photos: finalPhotos,
            paymentMethod: input.paymentMethod,
            driveFolder,
            sheetRow,
            revisionNotes: [],
            hasReviewed: false,
            resi: null,
          };

          await tx.orders.create({
            data: {
              id,
              product_id: BigInt(product.id),
              customer_name: shipping.name,
              phone: shipping.phone,
              address,
              street: shipping.street,
              benchmark: shipping.benchmark,
              province: shipping.province,
              city: shipping.city,
              district: shipping.district,
              subdistrict: shipping.subdistrict,
              postal_code: shipping.postalCode,
              courier_note: shipping.courierNote || null,
              product_name: product.name,
              variant_color: variantColor,
              moment: input.moment,
              custom_text: customText,
              production_speed: speed.label,
              production_speed_cost: speed.cost,
              grafir_option: grafirLabel,
              grafir_cost: grafirCost,
              has_card: input.includeCard,
              card_message: input.includeCard ? input.cardMessage : null,
              price: product.price,
              ongkir: courier.price,
              courier: courier.name,
              total,
              status: "Menunggu Bayar",
              ordered_at: now,
              photo_url: finalPhotos[0] ?? null,
              draft_url: null,
              payment_method: input.paymentMethod,
              drive_folder: driveFolder,
              sheet_row: sheetRow,
              has_reviewed: false,
              resi: null,
              data: legacyData,
              created_at: now,
              updated_at: now,
              order_photos: {
                create: finalPhotos.map((path, index) => ({
                  path,
                  sort_order: index,
                })),
              },
              order_logs: {
                create: [
                  {
                    lane: "Pelanggan",
                    message: `Membuat pesanan ${product.name} (${speed.label}${
                      grafirCost > 0 ? ", Tambah Grafir Laser" : ""
                    })`,
                    logged_at: now,
                  },
                ],
              },
            },
          });

          return {
            id,
            total,
            productName: product.name,
            status: "Menunggu Bayar",
          };
        });
      } catch (error) {
        if (isUniqueConstraintError(error) && attempt < 2) {
          continue;
        }

        throw error;
      }
    }

    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Gagal membuat kode pesanan. Silakan coba lagi.",
    });
  }

  async history(codes: string[]): Promise<HistoryOrder[]> {
    if (codes.length === 0) {
      return [];
    }

    const rows = await prisma.orders.findMany({
      where: { id: { in: codes } },
      include: {
        order_logs: { orderBy: { logged_at: "asc" } },
      },
      orderBy: [{ ordered_at: "desc" }, { id: "desc" }],
    });

    return rows.map((row) => ({
      id: row.id,
      productName: row.product_name ?? "",
      status: row.status ?? "",
      total: row.total,
      courier: row.courier ?? "",
      resi: row.resi,
      orderedAt: formatDate(row.ordered_at),
      photoUrl: row.photo_url ?? "",
      paymentMethod: row.payment_method ?? "",
      logs: row.order_logs.map((log) => ({
        time: formatDateTime(log.logged_at),
        lane: log.lane,
        message: log.message,
      })),
    }));
  }

  async confirmPayment(
    code: string,
    phone: string,
  ): Promise<{ id: string; status: string }> {
    if (isMidtransFullyConfigured()) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message:
          "Pembayaran demo dinonaktifkan karena Midtrans sudah dikonfigurasi.",
      });
    }

    const order = await prisma.orders.findUnique({ where: { id: code } });

    if (!order || normalizePhone(order.phone) !== normalizePhone(phone)) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Kode pesanan dan nomor WhatsApp tidak cocok.",
      });
    }

    if (order.status !== "Menunggu Bayar") {
      return { id: order.id, status: order.status ?? "" };
    }

    await prisma.$transaction(async (tx) => {
      await tx.orders.update({
        where: { id: order.id },
        data: {
          status: "Lunas",
          updated_at: new Date(),
        },
      });

      await tx.order_logs.create({
        data: {
          order_id: order.id,
          lane: "Sistem Website",
          message: `Pembayaran ${
            order.payment_method ?? "pesanan"
          } dikonfirmasi pelanggan (verifikasi otomatis).`,
          logged_at: new Date(),
        },
      });
    });

    return { id: order.id, status: "Lunas" };
  }
}

export const orderCheckoutService = new OrderCheckoutService();
