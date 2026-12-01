import { createFileRoute } from "@tanstack/react-router";

import { AdminSidebar } from "@/features/admin/AdminSidebar";
import { AdminToast } from "@/features/admin/AdminToast";
import { AdminTopbar } from "@/features/admin/AdminTopbar";
import { DesignModule } from "@/features/admin/modules/DesignModule";
import { FinanceModule } from "@/features/admin/modules/FinanceModule";
import { OrderDetailDrawer } from "@/features/admin/modules/OrderDetailDrawer";
import { OrdersModule } from "@/features/admin/modules/OrdersModule";
import { OverviewModule } from "@/features/admin/modules/OverviewModule";
import { ProductionModule } from "@/features/admin/modules/ProductionModule";
import { ShippingModule } from "@/features/admin/modules/ShippingModule";
import { useAdminState } from "@/features/admin/useAdminState";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Sistem Manajemen Toko — Kayu Story" },
      {
        name: "description",
        content:
          "Panel manajemen operasional internal Kayu Story: pesanan, studio desain grafis, workshop produksi, ekspedisi & keuangan.",
      },
    ],
  }),
  component: AdminPage,
});

export function AdminPage() {
  const admin = useAdminState();

  return (
    <div className="flex min-h-screen bg-background font-sans text-foreground">
      <AdminToast admin={admin} />
      <AdminSidebar admin={admin} />

      <main className="flex flex-1 flex-col overflow-x-hidden">
        <AdminTopbar admin={admin} />

        <div className="flex-1 space-y-6 p-6">
          {admin.activeModule === "overview" && <OverviewModule admin={admin} />}
          {admin.activeModule === "orders" && <OrdersModule admin={admin} />}
          {admin.activeModule === "design" && <DesignModule admin={admin} />}
          {admin.activeModule === "production" && <ProductionModule admin={admin} />}
          {admin.activeModule === "shipping" && <ShippingModule admin={admin} />}
          {admin.activeModule === "finance" && <FinanceModule admin={admin} />}
        </div>
      </main>

      <OrderDetailDrawer admin={admin} />
    </div>
  );
}
