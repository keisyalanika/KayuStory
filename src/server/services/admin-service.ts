import "server-only";

import {
  adminConfig,
  incomingStatuses,
  paidExcludedStatuses,
  reviewStatuses,
  workingStatuses,
} from "@/lib/config/admin";
import { adminOrderRepository } from "@/server/repositories/admin-order-repository";
import type {
  AdminMetrics,
  AdminOrder,
  AdminOverview,
} from "@/types/admin";

function isOneOf<T extends readonly string[]>(
  value: string,
  list: T,
): boolean {
  return (list as readonly string[]).includes(value);
}

function buildMetrics(orders: AdminOrder[]): AdminMetrics {
  const paidOrders = orders.filter(
    (order) => !isOneOf(order.status, paidExcludedStatuses),
  );

  const totalRevenue = paidOrders.reduce(
    (total, order) => total + order.total,
    0,
  );
  const totalShipping = paidOrders.reduce(
    (total, order) => total + order.ongkir,
    0,
  );
  const totalHpp = paidOrders.length * adminConfig.hppPerOrder;

  const statusCounts = orders.reduce<Record<string, number>>(
    (counts, order) => {
      counts[order.status] = (counts[order.status] ?? 0) + 1;

      return counts;
    },
    {},
  );

  return {
    totalOrders: orders.length,
    pendingPayment: statusCounts["Menunggu Bayar"] ?? 0,
    paidOrders: paidOrders.length,
    totalRevenue,
    totalHpp,
    totalShipping,
    netProfit: totalRevenue - totalHpp - totalShipping,
    incomingQueue: orders.filter((order) =>
      isOneOf(order.status, incomingStatuses),
    ).length,
    reviewQueue: orders.filter((order) =>
      isOneOf(order.status, reviewStatuses),
    ).length,
    workingQueue: orders.filter((order) =>
      isOneOf(order.status, workingStatuses),
    ).length,
    statusCounts,
  };
}

export class AdminService {
  async getOrders(): Promise<AdminOrder[]> {
    return adminOrderRepository.findAll();
  }

  async getOrder(orderId: string): Promise<AdminOrder | null> {
    return adminOrderRepository.findById(orderId);
  }

  async getOverview(): Promise<AdminOverview> {
    const orders = await adminOrderRepository.findAll();

    return {
      orders,
      metrics: buildMetrics(orders),
    };
  }
}

export const adminService = new AdminService();
