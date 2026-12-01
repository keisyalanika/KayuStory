import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";

import {
  ApiError,
  clearAuthSession,
  fetchConfig,
  fetchOrders,
  fetchSession,
  persistOrders,
  resetAllData,
} from "@/api/ksg-client";
import type { KSGConfig, KSGOrder, Status, UserSession } from "@/shared/ksg";

export type AdminModule = "overview" | "orders" | "design" | "production" | "shipping" | "finance";

export function useAdminState() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [config, setConfig] = useState<KSGConfig | null>(null);
  const [activeModule, setActiveModule] = useState<AdminModule>("overview");
  const [orders, setOrders] = useState<KSGOrder[]>([]);
  const [statusFilter, setStatusFilter] = useState<Status | "Semua">("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([fetchSession(), fetchOrders(), fetchConfig()])
      .then(([user, orderList, configData]) => {
        if (!active) return;
        setCurrentUser(user);
        setOrders(orderList);
        setConfig(configData);
      })
      .catch((error) => console.error("Gagal memuat data admin", error));
    return () => {
      active = false;
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleLogout = async () => {
    await clearAuthSession();
    navigate({ to: "/login" });
  };

  const handleReloadData = async () => {
    try {
      const reset = await resetAllData();
      setOrders(reset.orders);
      showToast("Data pesanan berhasil di-refresh!");
    } catch (error) {
      showToast(error instanceof ApiError ? error.message : "Gagal memuat ulang data.");
    }
  };

  // Helper to mutate order and append log
  const mutateOrder = (
    id: string,
    patch: Partial<KSGOrder>,
    logMessage: string,
    lane: KSGOrder["logs"][0]["lane"],
  ) => {
    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes() < 10 ? "0" : ""}${now.getMinutes()}`;
    const nextOrders = orders.map((o) => {
      if (o.id === id) {
        return {
          ...o,
          ...patch,
          logs: [
            ...o.logs,
            {
              time: `Hari ini ${timeStr}`,
              lane,
              message: logMessage,
            },
          ],
        };
      }
      return o;
    });
    setOrders(nextOrders);
    persistOrders(nextOrders).catch((error) => {
      if (error instanceof ApiError) {
        showToast(error.message);
        return;
      }
      console.error("Gagal menyimpan pesanan", error);
    });
  };

  const statusList = config?.statuses ?? [];
  const defaultPhotos = config?.defaultPhotos ?? [];

  const selectedOrder = orders.find((o) => o.id === selectedOrderId);
  const paidOrders = orders.filter(
    (o) => o.status !== "Menunggu Bayar" && o.status !== "Kedaluwarsa",
  );
  const totalOmset = paidOrders.reduce((sum, o) => sum + o.total, 0);
  const totalHppKayu = paidOrders.length * 55000;
  const totalOngkir = paidOrders.reduce((sum, o) => sum + (o.ongkir ?? 0), 0);
  const labaBersih = totalOmset - totalHppKayu - totalOngkir;

  return {
    currentUser,
    config,
    activeModule,
    setActiveModule,
    orders,
    setOrders,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    selectedOrderId,
    setSelectedOrderId,
    toastMsg,
    showToast,
    handleLogout,
    handleReloadData,
    mutateOrder,
    statusList,
    defaultPhotos,
    selectedOrder,
    paidOrders,
    totalOmset,
    totalHppKayu,
    totalOngkir,
    labaBersih,
  };
}

export type AdminState = ReturnType<typeof useAdminState>;
export type AdminReadyState = AdminState & {
  config: KSGConfig;
};
