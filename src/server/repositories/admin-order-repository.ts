import "server-only";

import { prisma } from "@/lib/db";
import { formatDate, formatDateTime } from "@/lib/utils";
import { engravingDesignSchema } from "@/lib/zod/engraving";
import type { AdminOrder } from "@/types/admin";
import type { EngravingDesign } from "@/types/engraving";

const orderInclude = {
  order_logs: { orderBy: { logged_at: "asc" as const } },
  order_photos: { orderBy: { sort_order: "asc" as const } },
  order_revision_notes: { orderBy: { created_at: "asc" as const } },
};

async function fetchOrderRows() {
  return prisma.orders.findMany({
    include: orderInclude,
    orderBy: [{ ordered_at: "desc" as const }, { id: "desc" as const }],
  });
}

type OrderRow = Awaited<ReturnType<typeof fetchOrderRows>>[number];

function readEngraving(data: unknown): EngravingDesign | null {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return null;
  }

  const parsed = engravingDesignSchema.safeParse(
    (data as Record<string, unknown>).engraving,
  );

  return parsed.success ? parsed.data : null;
}

function mapOrder(row: OrderRow): AdminOrder {
  return {
    id: row.id,
    customerName: row.customer_name ?? "",
    phone: row.phone ?? "",
    address: row.address ?? "",
    street: row.street ?? "",
    benchmark: row.benchmark ?? "",
    province: row.province ?? "",
    city: row.city ?? "",
    district: row.district ?? "",
    subdistrict: row.subdistrict ?? "",
    postalCode: row.postal_code ?? "",
    courierNote: row.courier_note ?? "",
    productName: row.product_name ?? "",
    variantColor: row.variant_color ?? "",
    moment: row.moment ?? "",
    customText: row.custom_text ?? "",
    engraving: readEngraving(row.data),
    productionSpeed: row.production_speed ?? "",
    productionSpeedCost: row.production_speed_cost,
    grafirOption: row.grafir_option ?? "",
    grafirCost: row.grafir_cost,
    hasCard: row.has_card,
    cardMessage: row.card_message ?? "",
    price: row.price,
    ongkir: row.ongkir,
    courier: row.courier ?? "",
    total: row.total,
    status: row.status ?? "",
    orderedAt: formatDate(row.ordered_at),
    photoUrl: row.photo_url ?? "",
    draftUrl: row.draft_url ?? "",
    previewVideoUrl: row.preview_video_url ?? "",
    isNeedPreview: row.is_need_preview,
    photos: row.order_photos.map((photo) => photo.path),
    paymentMethod: row.payment_method ?? "",
    driveFolder: row.drive_folder ?? "",
    sheetRow: row.sheet_row,
    revisionNotes: row.order_revision_notes.map((note) => note.note),
    hasReviewed: row.has_reviewed,
    resi: row.resi ?? "",
    midtransOrderId: row.midtrans_order_id ?? "",
    midtransTransactionId: row.midtrans_transaction_id ?? "",
    midtransTransactionStatus: row.midtrans_transaction_status ?? "",
    midtransPaymentType: row.midtrans_payment_type ?? "",
    midtransPaidAt: formatDateTime(row.midtrans_paid_at),
    logs: row.order_logs.map((log) => ({
      time: formatDateTime(log.logged_at),
      lane: log.lane,
      message: log.message,
    })),
  };
}

export class AdminOrderRepository {
  async findAll(): Promise<AdminOrder[]> {
    const rows = await fetchOrderRows();

    return rows.map(mapOrder);
  }

  async findById(orderId: string): Promise<AdminOrder | null> {
    const row = await prisma.orders.findUnique({
      where: { id: orderId },
      include: orderInclude,
    });

    return row ? mapOrder(row) : null;
  }
}

export const adminOrderRepository = new AdminOrderRepository();
