"use client";

import { useEffect } from "react";

import { useOrderDraft } from "@/hooks/use-order-draft";
import { useOrderHistory } from "@/hooks/use-order-history";

export function useHydrateOrderStores() {
  useEffect(() => {
    void useOrderDraft.persist.rehydrate();
    void useOrderHistory.persist.rehydrate();
  }, []);
}
