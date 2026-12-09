"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useOrderDraft } from "@/hooks/use-order-draft";
import { useOrderHistory } from "@/hooks/use-order-history";
import { useTRPC } from "@/lib/api/trpc";

export function useCheckout() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const addHistoryItem = useOrderHistory((state) => state.addItem);

  const createOrder = useMutation(
    trpc.order.create.mutationOptions({
      onSuccess: (data) => {
        addHistoryItem({
          code: data.id,
          productName: data.productName,
          total: data.total,
          createdAt: new Date().toISOString(),
          phone: useOrderDraft.getState().draft.shipping.phone || undefined,
        });
      },
    }),
  );

  const confirmPayment = useMutation(
    trpc.order.confirmPayment.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries();
      },
    }),
  );

  const createSnap = useMutation(trpc.payment.createSnap.mutationOptions());

  const syncStatus = useMutation(
    trpc.payment.syncStatus.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries();
      },
    }),
  );

  const deleteOrder = useMutation(
    trpc.order.deleteOrder.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries();
      },
    }),
  );

  return {
    createOrder,
    confirmPayment,
    createSnap,
    syncStatus,
    deleteOrder,
  };
}
