import type { Metadata } from "next";

import { OrdersTable } from "@/app/admin/_components/orders-table";
import { adminService } from "@/server/services/admin-service";

export const metadata: Metadata = {
  title: "Manajemen Pesanan",
};

type OrdersPageProps = {
  searchParams: Promise<{ status?: string | string[] }>;
};

export default async function AdminOrdersPage({
  searchParams,
}: OrdersPageProps) {
  const orders = await adminService.getOrders();
  const params = await searchParams;
  const status = Array.isArray(params.status)
    ? params.status[0]
    : params.status;

  return <OrdersTable orders={orders} initialStatus={status} />;
}
