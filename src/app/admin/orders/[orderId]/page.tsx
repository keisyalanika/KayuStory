import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { OrderDetailView } from "@/app/admin/_components/order-detail-view";
import { adminService } from "@/server/services/admin-service";

export const metadata: Metadata = {
  title: "Detail Pesanan",
};

export const dynamic = "force-dynamic";

type OrderDetailPageProps = {
  params: Promise<{ orderId: string }>;
};

export default async function AdminOrderDetailPage({
  params,
}: OrderDetailPageProps) {
  const { orderId } = await params;
  const order = await adminService.getOrder(orderId);

  if (!order) {
    notFound();
  }

  return <OrderDetailView order={order} />;
}
