"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { siteConfig } from "@/lib/config/site";
import type { CheckoutShipping, PendingOrder } from "@/types/order";

export type OrderDraft = {
  step: number;
  productId: number | null;
  variantColor: string;
  moment: string;
  customText: string;
  productionSpeed: string;
  grafirOption: string;
  photos: string[];
  includeCard: boolean;
  cardMessage: string;
  courierId: string;
  paymentMethod: string;
  shipping: CheckoutShipping;
  pendingOrder: PendingOrder | null;
};

const emptyShipping: CheckoutShipping = {
  name: "",
  phone: "",
  street: "",
  benchmark: "",
  province: "",
  city: "",
  district: "",
  subdistrict: "",
  postalCode: "",
  courierNote: "",
};

export const defaultOrderDraft: OrderDraft = {
  step: 0,
  productId: null,
  variantColor: "",
  moment: siteConfig.moments[0] ?? "",
  customText: "",
  productionSpeed: siteConfig.productionSpeeds[0]?.id ?? "normal",
  grafirOption: siteConfig.grafirOptions[0]?.id ?? "tanpa",
  photos: [],
  includeCard: true,
  cardMessage: "",
  courierId: siteConfig.couriers[0]?.id ?? "",
  paymentMethod: siteConfig.paymentMethods[0] ?? "QRIS",
  shipping: emptyShipping,
  pendingOrder: null,
};

type OrderDraftState = {
  draft: OrderDraft;
  setDraft: (patch: Partial<OrderDraft>) => void;
  setShipping: (patch: Partial<CheckoutShipping>) => void;
  setStep: (step: number) => void;
  resetDraft: () => void;
  startNewOrder: () => void;
  startProductDraft: (productId: number, variantColor: string) => void;
};

export const useOrderDraft = create<OrderDraftState>()(
  persist(
    (set) => ({
      draft: defaultOrderDraft,
      setDraft: (patch) =>
        set((state) => ({ draft: { ...state.draft, ...patch } })),
      setShipping: (patch) =>
        set((state) => ({
          draft: {
            ...state.draft,
            shipping: { ...state.draft.shipping, ...patch },
          },
        })),
      setStep: (step) =>
        set((state) => ({
          draft: { ...state.draft, step: Math.max(0, Math.min(2, step)) },
        })),
      resetDraft: () => set({ draft: defaultOrderDraft }),
      startNewOrder: () =>
        set((state) => ({
          draft: {
            ...defaultOrderDraft,
            productId: state.draft.productId,
            shipping: state.draft.shipping,
            paymentMethod: state.draft.paymentMethod,
          },
        })),
      startProductDraft: (productId, variantColor) =>
        set((state) => ({
          draft: {
            ...defaultOrderDraft,
            productId,
            variantColor,
            shipping: state.draft.shipping,
            paymentMethod: state.draft.paymentMethod,
          },
        })),
    }),
    {
      name: "kayustory.order-draft",
      version: 2,
      skipHydration: true,
      migrate: (persistedState, version) => {
        const state = persistedState as
          | { draft?: OrderDraft }
          | undefined;

        if (!state?.draft) {
          return persistedState as OrderDraftState;
        }

        if (version < 2) {
          const oldStep = state.draft.step ?? 0;
          const newStep = oldStep <= 1 ? 0 : oldStep === 2 ? 1 : 2;

          return {
            ...state,
            draft: { ...state.draft, step: newStep },
          } as OrderDraftState;
        }

        return persistedState as OrderDraftState;
      },
    },
  ),
);
