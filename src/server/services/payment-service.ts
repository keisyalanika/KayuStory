import "server-only";

import { TRPCError } from "@trpc/server";

import type { orders } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import {
  baseOrderCode,
  createSnapTransaction,
  formatMidtransPaymentMethod,
  getTransactionStatus,
  isMidtransServerConfigured,
  MidtransApiError,
  verifyMidtransSignature,
} from "@/lib/midtrans";
import type {
  MidtransNotification,
  MidtransStatusResponse,
} from "@/types/midtrans";

type MidtransPayload = MidtransNotification | MidtransStatusResponse;

function normalizePhone(value: string | null): string {
  return (value ?? "").replace(/\D/g, "");
}

function isTerminalTransactionStatus(status: string | null): boolean {
  return ["settlement", "capture", "expire", "cancel", "deny", "failure"].includes(
    status ?? "",
  );
}

function targetOrderStatus(payload: MidtransPayload): string | null {
  if (payload.transaction_status === "settlement") {
    return "Lunas";
  }

  if (payload.transaction_status === "capture") {
    return payload.fraud_status === "challenge" ? null : "Lunas";
  }

  if (payload.transaction_status === "pending") {
    return "Menunggu Bayar";
  }

  if (
    ["deny", "cancel", "expire", "failure"].includes(
      payload.transaction_status,
    )
  ) {
    return "Kedaluwarsa";
  }

  return null;
}

function buildPaymentLog(
  payload: MidtransPayload,
  targetStatus: string | null,
  paymentMethod: string,
): string {
  if (targetStatus === "Lunas") {
    return `Pembayaran ${paymentMethod} berhasil dikonfirmasi via Midtrans.`;
  }

  if (targetStatus === "Kedaluwarsa") {
    return `Pembayaran ${paymentMethod} gagal/kedaluwarsa (status: ${payload.transaction_status}).`;
  }

  return `Pembayaran ${paymentMethod} berstatus ${payload.transaction_status}.`;
}

export class PaymentService {
  async createSnap(code: string, phone: string) {
    const order = await prisma.orders.findUnique({ where: { id: code } });

    if (!order || normalizePhone(order.phone) !== normalizePhone(phone)) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Kode pesanan dan nomor WhatsApp tidak cocok.",
      });
    }

    if (order.status !== "Menunggu Bayar") {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message:
          order.status === "Lunas"
            ? "Pesanan ini sudah dibayar."
            : "Status pesanan ini tidak dapat dibayar lagi.",
      });
    }

    if (!isMidtransServerConfigured()) {
      throw new TRPCError({
        code: "PRECONDITION_FAILED",
        message:
          "Midtrans belum dikonfigurasi. Isi MIDTRANS_SERVER_KEY dan NEXT_PUBLIC_MIDTRANS_CLIENT_KEY.",
      });
    }

    const tokenAgeMs = Date.now() - (order.midtrans_updated_at?.getTime() ?? 0);
    const tokenFresh = tokenAgeMs < 23 * 60 * 60 * 1000;

    if (
      order.midtrans_token &&
      order.midtrans_redirect_url &&
      !isTerminalTransactionStatus(order.midtrans_transaction_status) &&
      tokenFresh
    ) {
      return {
        token: order.midtrans_token,
        redirectUrl: order.midtrans_redirect_url,
        midtransOrderId: order.midtrans_order_id ?? order.id,
      };
    }

    const candidateOrderIds = [
      order.midtrans_order_id ?? order.id,
      `${order.id}-R${Date.now().toString().slice(-6)}`,
    ];

    let lastError: unknown = null;

    for (const midtransOrderId of candidateOrderIds) {
      try {
        const snap = await createSnapTransaction({
          orderId: midtransOrderId,
          total: order.total,
          customerName: order.customer_name ?? "Pelanggan Kayu Story",
          phone: order.phone ?? "",
          productName: order.product_name ?? "Spinning Box",
        });

        await prisma.orders.update({
          where: { id: order.id },
          data: {
            midtrans_order_id: midtransOrderId,
            midtrans_token: snap.token,
            midtrans_redirect_url: snap.redirect_url,
            midtrans_transaction_status: "created",
            midtrans_updated_at: new Date(),
            updated_at: new Date(),
          },
        });

        return {
          token: snap.token,
          redirectUrl: snap.redirect_url,
          midtransOrderId,
        };
      } catch (error) {
        lastError = error;

        if (
          error instanceof MidtransApiError &&
          (error.statusCode === "406" ||
            error.message.toLowerCase().includes("order_id"))
        ) {
          continue;
        }

        throw error;
      }
    }

    throw new TRPCError({
      code: "BAD_GATEWAY",
      message:
        lastError instanceof Error
          ? lastError.message
          : "Gagal membuat transaksi Midtrans.",
    });
  }

  async syncStatus(code: string, phone: string) {
    const order = await prisma.orders.findUnique({ where: { id: code } });

    if (!order || normalizePhone(order.phone) !== normalizePhone(phone)) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Kode pesanan dan nomor WhatsApp tidak cocok.",
      });
    }

    if (!order.midtrans_order_id && !order.midtrans_token) {
      return {
        status: order.status ?? "",
        transactionStatus: order.midtrans_transaction_status,
        paymentType: order.midtrans_payment_type,
      };
    }

    if (!isMidtransServerConfigured()) {
      throw new TRPCError({
        code: "PRECONDITION_FAILED",
        message: "Midtrans belum dikonfigurasi.",
      });
    }

    const midtransOrderId = order.midtrans_order_id ?? order.id;

    try {
      const status = await getTransactionStatus(midtransOrderId);
      const result = await this.applyStatus(order, status);

      return result;
    } catch (error) {
      if (error instanceof MidtransApiError && error.statusCode === "404") {
        return {
          status: order.status ?? "",
          transactionStatus: order.midtrans_transaction_status,
          paymentType: order.midtrans_payment_type,
        };
      }

      throw error;
    }
  }

  async handleNotification(
    payload: MidtransNotification,
  ): Promise<{ ok: true }> {
    const orderId =
      typeof payload.order_id === "string" ? payload.order_id : "";
    const code = baseOrderCode(orderId);

    if (!code) {
      // Midtrans Dashboard "Test notification URL" sends a synthetic payload
      // that is not tied to a real order. Acknowledge it so the dashboard test
      // passes, but do not mutate anything.
      console.warn(
        "[midtrans] ignored non-order notification:",
        orderId || "(empty order_id)",
      );

      return { ok: true };
    }

    if (!verifyMidtransSignature(payload)) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "Signature Midtrans tidak valid.",
      });
    }

    const order = await prisma.orders.findUnique({ where: { id: code } });

    if (!order) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Pesanan tidak ditemukan.",
      });
    }

    const grossAmount = Math.round(Number(payload.gross_amount ?? 0));

    if (!Number.isFinite(grossAmount) || grossAmount !== order.total) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Nominal pembayaran tidak cocok dengan total pesanan.",
      });
    }

    await this.applyStatus(order, payload);

    return { ok: true };
  }

  private async applyStatus(
    order: orders,
    payload: MidtransPayload,
  ): Promise<{
    status: string;
    transactionStatus: string;
    paymentType: string;
  }> {
    const paymentMethod = formatMidtransPaymentMethod(payload);
    const transactionStatus = payload.transaction_status;
    const nextStatus = targetOrderStatus(payload);
    const statusChanged = Boolean(nextStatus && nextStatus !== order.status);
    const transactionChanged =
      transactionStatus !== order.midtrans_transaction_status;
    const shouldLog = statusChanged || transactionChanged;
    const now = new Date();
    const paidAt =
      nextStatus === "Lunas" ? (order.midtrans_paid_at ?? now) : order.midtrans_paid_at;

    await prisma.$transaction(async (tx) => {
      await tx.orders.update({
        where: { id: order.id },
        data: {
          midtrans_order_id: payload.order_id,
          midtrans_transaction_id:
            payload.transaction_id ?? order.midtrans_transaction_id,
          midtrans_transaction_status: transactionStatus,
          midtrans_payment_type:
            payload.payment_type ?? order.midtrans_payment_type,
          midtrans_fraud_status:
            payload.fraud_status ?? order.midtrans_fraud_status,
          midtrans_paid_at: paidAt,
          midtrans_updated_at: now,
          payment_method: paymentMethod,
          status: nextStatus ?? order.status,
          updated_at: now,
        },
      });

      if (shouldLog) {
        await tx.order_logs.create({
          data: {
            order_id: order.id,
            lane: "Sistem Pembayaran",
            message: buildPaymentLog(payload, nextStatus, paymentMethod),
            logged_at: now,
          },
        });
      }
    });

    return {
      status: nextStatus ?? order.status ?? "",
      transactionStatus,
      paymentType: paymentMethod,
    };
  }
}

export const paymentService = new PaymentService();
