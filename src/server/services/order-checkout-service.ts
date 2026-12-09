import "server-only";

import { TRPCError } from "@trpc/server";

import { Prisma } from "@/generated/prisma/client";
import { midtransPaymentMethod } from "@/lib/config/payment";
import { resolveShippingQuote } from "@/lib/config/shipping";
import { siteConfig } from "@/lib/config/site";
import { prisma } from "@/lib/db";
import { engravingSummary } from "@/lib/engraving";
import { isMidtransFullyConfigured } from "@/lib/midtrans";
import { formatDate, formatDateTime } from "@/lib/utils";
import type { CheckoutInput } from "@/lib/zod/checkout";
import { productRepository } from "@/server/repositories/product-repository";
import { shippingRateService } from "@/server/services/shipping-rate-service";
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
    const shippingRates = await shippingRateService.getRates();
    const shippingQuote = resolveShippingQuote(input.shipping, shippingRates);

    if (!shippingQuote) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Wilayah pengiriman tidak valid.",
      });
    }

    const noGrafirLabel =
      siteConfig.grafirOptions.find((item) => item.id === "tanpa")?.label ??
      "Tanpa Grafir / Polos";
    const useGrafir = grafir.id !== "tanpa";

    if (useGrafir && !input.engraving) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Desain ukiran wajib diisi.",
      });
    }

    const grafirCost = useGrafir ? grafir.cost : 0;
    const insuranceCost = siteConfig.packagingInsurancePrice;
    const total =
      product.price +
      speed.cost +
      grafirCost +
      insuranceCost +
      shippingQuote.cost;

    const variantColor = premium
      ? "Pine Wood"
      : input.variantColor || product.colors[0]?.name || "Brown Oak";
    const customText = useGrafir
      ? engravingSummary(input.engraving, noGrafirLabel)
      : noGrafirLabel;
    const grafirLabel = useGrafir ? grafir.label : noGrafirLabel;

    const finalPhotos = input.photos.slice(0, siteConfig.maxOrderPhotos);
    const shipping = input.shipping;
    const address = buildAddress(shipping);
    const now = new Date();

    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        return await prisma.$transaction(async (tx) => {
          const id = await nextOrderId(tx);
          const sheetRow = Number(id.replace("KSG-", ""));
          const driveFolder = `/${id}/${siteConfig.maxOrderPhotos}-foto-upload/`;
          const dateLabel = formatDate(now);

          const legacyData: Prisma.InputJsonValue = {
            id,
            name: shipping.name,
            phone: shipping.phone,
            address,
            street: shipping.street,
            benchmark: shipping.benchmark,
            province: shipping.province,
            provinceCode: shipping.provinceCode,
            city: shipping.city,
            cityCode: shipping.cityCode,
            district: shipping.district,
            districtCode: shipping.districtCode,
            subdistrict: shipping.subdistrict,
            subdistrictCode: shipping.subdistrictCode,
            postalCode: shipping.postalCode,
            courierNote: shipping.courierNote,
            product: product.name,
            variantColor,
            moment: input.moment,
            customText,
            isNeedPreview: input.isNeedPreview,
            previewVideoUrl: null,
            productionSpeed: speed.label,
            productionSpeedCost: speed.cost,
            grafirOption: grafirLabel,
            grafirCost,
            engraving: input.engraving,
            card: false,
            cardMsg: "",
            price: product.price,
            insuranceCost,
            ongkir: shippingQuote.cost,
            shippingZone: shippingQuote.label,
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
              is_need_preview: input.isNeedPreview,
              preview_video_url: null,
              production_speed: speed.label,
              production_speed_cost: speed.cost,
              grafir_option: grafirLabel,
              grafir_cost: grafirCost,
              has_card: false,
              card_message: null,
              price: product.price,
              ongkir: shippingQuote.cost,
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
      previewVideoUrl: row.preview_video_url ?? "",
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

  async deleteOrder(
    code: string,
    phone: string,
  ): Promise<{ id: string }> {
    const order = await prisma.orders.findUnique({ where: { id: code } });

    if (!order || normalizePhone(order.phone) !== normalizePhone(phone)) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Kode pesanan dan nomor WhatsApp tidak cocok.",
      });
    }

    if (order.status !== "Menunggu Bayar" && order.status !== "Kedaluwarsa") {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message:
          order.status === "Lunas"
            ? "Pesanan sudah dibayar dan tidak bisa dihapus."
            : "Pesanan sudah diproses. Hubungi admin untuk membatalkan.",
      });
    }

    const transactionStatus = order.midtrans_transaction_status ?? "";

    if (["settlement", "capture"].includes(transactionStatus)) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message:
          "Pembayaran sudah diterima. Pesanan tidak bisa dihapus, hubungi admin.",
      });
    }

    if (
      order.status !== "Kedaluwarsa" &&
      ["pending", "created"].includes(transactionStatus)
    ) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message:
          "Pembayaran sedang berjalan. Selesaikan atau tunggu kedaluwarsa sebelum menghapus pesanan.",
      });
    }

    await prisma.orders.delete({ where: { id: order.id } });

    return { id: order.id };
  }
}

export const orderCheckoutService = new OrderCheckoutService();
