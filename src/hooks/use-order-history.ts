"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

import { useTRPC } from "@/lib/api/trpc";
import type { HistoryOrder, OrderHistoryItem } from "@/types/order";

type OrderHistoryState = {
  items: OrderHistoryItem[];
  addItem: (item: OrderHistoryItem) => void;
  removeItem: (code: string) => void;
  clear: () => void;
};

export const useOrderHistory = create<OrderHistoryState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({
          items: [
            item,
            ...state.items.filter((existing) => existing.code !== item.code),
          ].slice(0, 50),
        })),
      removeItem: (code) =>
        set((state) => ({
          items: state.items.filter((item) => item.code !== code),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "kayustory.order-history",
      version: 1,
      skipHydration: true,
    },
  ),
);

export function useOrderHistoryStatus() {
  const items = useOrderHistory((state) => state.items);
  const trpc = useTRPC();
  const codes = useMemo(() => items.map((item) => item.code), [items]);

  const query = useQuery({
    ...trpc.order.history.queryOptions({ codes }),
    enabled: codes.length > 0,
    staleTime: 15_000,
    refetchOnWindowFocus: true,
  });

  const ordersByCode = useMemo(() => {
    const map = new Map<string, HistoryOrder>();

    for (const order of query.data ?? []) {
      map.set(order.id, order);
    }

    return map;
  }, [query.data]);

  return {
    items,
    orders: query.data ?? [],
    ordersByCode,
    isLoading: query.isLoading,
    refetch: query.refetch,
  };
}
