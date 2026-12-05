import "server-only";

import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import type { TrackedOrder } from "@/types/order";

export class OrderRepository {
  async findByCode(code: string): Promise<TrackedOrder | null> {
    const row = await prisma.orders.findUnique({
      where: { id: code },
      include: {
        order_logs: { orderBy: { logged_at: "asc" } },
      },
    });

    if (!row) {
      return null;
    }

    return {
      id: row.id,
      customerName: row.customer_name ?? "",
      productName: row.product_name ?? "",
      status: row.status ?? "",
      total: row.total,
      courier: row.courier ?? "",
      resi: row.resi,
      orderedAt: formatDate(row.ordered_at),
      logs: row.order_logs.map((log) => ({
        time: formatDate(log.logged_at),
        lane: log.lane,
        message: log.message,
      })),
    };
  }
}

export const orderRepository = new OrderRepository();
