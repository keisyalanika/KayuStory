import type { Metadata } from "next";

import { KanbanClient } from "@/app/admin/_components/kanban/kanban-client";
import { adminService } from "@/server/services/admin-service";

export const metadata: Metadata = {
  title: "Kanban Produksi",
};

export default async function AdminProduksiPage() {
  const orders = await adminService.getOrders();

  return <KanbanClient orders={orders} />;
}
