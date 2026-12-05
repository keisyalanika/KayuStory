"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AdminProductsView = "table" | "card";

type AdminProductsViewState = {
  view: AdminProductsView;
  setView: (view: AdminProductsView) => void;
};

export const useAdminProductsView = create<AdminProductsViewState>()(
  persist(
    (set) => ({
      view: "table",
      setView: (view) => set({ view }),
    }),
    {
      name: "kayustory.admin-products-view",
    },
  ),
);
