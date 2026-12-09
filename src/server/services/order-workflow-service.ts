import "server-only";

import { TRPCError } from "@trpc/server";

import type { KanbanColumnId } from "@/lib/config/admin";
import { prisma } from "@/lib/db";

type OrderPatch = {
  status: string;
  resi?: string;
  draft_url?: string | null;
  preview_video_url?: string | null;
};

function isGoogleDriveUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      ["drive.google.com", "docs.google.com"].includes(url.hostname)
    );
  } catch {
    return false;
  }
}

function resolveKanbanStatus(
  currentStatus: string,
  targetColumn: KanbanColumnId,
): string {
  switch (targetColumn) {
    case "masuk":
      return "Lunas";
    case "dikerjakan":
      return currentStatus === "Lunas" ||
        currentStatus === "Revisi Diminta" ||
        currentStatus === "Menunggu Bayar"
        ? "Desain"
        : "Produksi";
    case "review":
      return "Review Draft";
    case "dikirim":
      return "Dikirim";
    case "selesai":
      return "Diterima";
  }
}

function kanbanLogMessage(
  targetColumn: KanbanColumnId,
  nextStatus: string,
): string {
  switch (targetColumn) {
    case "masuk":
      return "Pesanan dikembalikan ke antrean Pesan Masuk.";
    case "dikerjakan":
      return nextStatus === "Desain"
        ? "Pesanan mulai dikerjakan (tahap desain)."
        : "Pesanan dilanjutkan ke produksi.";
    case "review":
      return "Pesanan menunggu review pelanggan.";
    case "dikirim":
      return "Pesanan ditandai dikirim. Silakan lengkapi nomor resi.";
    case "selesai":
      return "Pesanan selesai/diterima.";
  }
}

export class OrderWorkflowService {
  private async transition(
    orderId: string,
    patch: OrderPatch,
    lane: string,
    message: string,
  ): Promise<void> {
    await prisma.$transaction(async (tx) => {
      const exists = await tx.orders.findUnique({
        where: { id: orderId },
        select: { id: true },
      });

      if (!exists) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Pesanan tidak ditemukan.",
        });
      }

      await tx.orders.update({
        where: { id: orderId },
        data: {
          ...patch,
          updated_at: new Date(),
        },
      });

      await tx.order_logs.create({
        data: {
          order_id: orderId,
          lane,
          message,
          logged_at: new Date(),
        },
      });
    });
  }

  async moveToKanbanColumn(
    orderId: string,
    targetColumn: KanbanColumnId,
    previewVideoUrl?: string,
  ): Promise<{
    id: string;
    status: string;
    resi: string | null;
    previewVideoUrl: string | null;
  }> {
    const order = await prisma.orders.findUnique({
      where: { id: orderId },
      select: {
        id: true,
        status: true,
        resi: true,
        photo_url: true,
        draft_url: true,
        preview_video_url: true,
      },
    });

    if (!order) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Pesanan tidak ditemukan.",
      });
    }

    const currentStatus = order.status ?? "";

    if (currentStatus === "Kedaluwarsa") {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Pesanan kedaluwarsa tidak dapat dipindahkan.",
      });
    }

    if (targetColumn === "masuk" && currentStatus !== "Lunas") {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message:
          "Pesanan yang sudah diproses tidak bisa dikembalikan ke Pesan Masuk.",
      });
    }

    const nextStatus = resolveKanbanStatus(currentStatus, targetColumn);
    const nextResi =
      targetColumn !== "dikirim" && targetColumn !== "selesai"
        ? null
        : order.resi;
    const nextDraftUrl =
      targetColumn === "review"
        ? order.draft_url ?? order.photo_url ?? null
        : order.draft_url;
    let nextPreviewVideoUrl = order.preview_video_url;

    if (targetColumn === "review") {
      const candidate = (
        previewVideoUrl ??
        order.preview_video_url ??
        ""
      ).trim();

      if (!isGoogleDriveUrl(candidate)) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message:
            "Link Google Drive video preview wajib diisi sebelum pesanan masuk tahap review.",
        });
      }

      nextPreviewVideoUrl = candidate;
    }

    const statusChanged = nextStatus !== currentStatus;
    const resiChanged = nextResi !== order.resi;
    const draftChanged = nextDraftUrl !== order.draft_url;
    const previewChanged =
      nextPreviewVideoUrl !== order.preview_video_url;

    if (
      !statusChanged &&
      !resiChanged &&
      !draftChanged &&
      !previewChanged
    ) {
      return {
        id: order.id,
        status: currentStatus,
        resi: nextResi,
        previewVideoUrl: nextPreviewVideoUrl,
      };
    }

    await prisma.$transaction(async (tx) => {
      await tx.orders.update({
        where: { id: order.id },
        data: {
          status: nextStatus,
          resi: nextResi,
          draft_url: nextDraftUrl,
          preview_video_url: nextPreviewVideoUrl,
          updated_at: new Date(),
        },
      });

      await tx.order_logs.create({
        data: {
          order_id: order.id,
          lane: "Admin Produksi",
          message: kanbanLogMessage(targetColumn, nextStatus),
          logged_at: new Date(),
        },
      });
    });

    return {
      id: order.id,
      status: nextStatus,
      resi: nextResi,
      previewVideoUrl: nextPreviewVideoUrl,
    };
  }

  async saveResi(orderId: string, resiInput: string): Promise<void> {
    const order = await prisma.orders.findUnique({
      where: { id: orderId },
      select: { courier: true },
    });

    if (!order) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Pesanan tidak ditemukan.",
      });
    }

    const resi = resiInput.trim().toUpperCase();

    await this.transition(
      orderId,
      { status: "Dikirim", resi },
      "Admin & Keuangan",
      `Nomor resi ${resi} diinput oleh staff. Paket diserahkan ke ${
        order.courier ?? "kurir"
      }.`,
    );
  }
}

export const orderWorkflowService = new OrderWorkflowService();
