"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  ENGRAVING_DEFAULT_FONT,
  ENGRAVING_DEFAULT_SIZE,
} from "@/lib/config/engraving";
import { siteConfig } from "@/lib/config/site";
import type { EngravingDesign } from "@/types/engraving";
import type { CheckoutShipping, PendingOrder } from "@/types/order";

export type OrderDraft = {
  step: number;
  productId: number | null;
  variantColor: string;
  moment: string;
  isNeedPreview: boolean;
  engraving: EngravingDesign | null;
  productionSpeed: string;
  grafirOption: string;
  photos: string[];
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
  provinceCode: "",
  city: "",
  cityCode: "",
  district: "",
  districtCode: "",
  subdistrict: "",
  subdistrictCode: "",
  postalCode: "",
  courierNote: "",
};

export const defaultOrderDraft: OrderDraft = {
  step: 0,
  productId: null,
  variantColor: "",
  moment: siteConfig.moments[0] ?? "",
  isNeedPreview: true,
  engraving: null,
  productionSpeed: siteConfig.productionSpeeds[0]?.id ?? "normal",
  grafirOption: siteConfig.grafirOptions[0]?.id ?? "tanpa",
  photos: [],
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
      version: 5,
      skipHydration: true,
      migrate: (persistedState, version) => {
        const state = persistedState as
          | { draft?: OrderDraft }
          | undefined;

        if (!state?.draft) {
          return persistedState as OrderDraftState;
        }

        const draft: OrderDraft & {
          includeCard?: boolean;
          cardMessage?: string;
          customText?: string;
          isNeedPreview?: boolean;
        } = { ...state.draft };

        if (version < 2) {
          const oldStep = draft.step ?? 0;
          draft.step = oldStep <= 1 ? 0 : oldStep === 2 ? 1 : 2;
        }

        if (version < 3) {
          delete draft.includeCard;
          delete draft.cardMessage;
          draft.shipping = {
            ...draft.shipping,
            province: "",
            provinceCode: "",
            city: "",
            cityCode: "",
            district: "",
            districtCode: "",
            subdistrict: "",
            subdistrictCode: "",
            postalCode: "",
          };
        }

        if (version < 4) {
          const legacyText = draft.customText?.trim() ?? "";
          draft.engraving = legacyText
            ? {
                mode: "text",
                layers: [
                  {
                    id: "layer-1",
                    text: legacyText,
                    font: ENGRAVING_DEFAULT_FONT,
                    size: ENGRAVING_DEFAULT_SIZE,
                    align: "center",
                  },
                ],
                image: null,
              }
            : null;
          delete draft.customText;
        }

        if (version < 5) {
          draft.isNeedPreview = draft.isNeedPreview ?? true;
        }

        return { ...state, draft } as OrderDraftState;
      },
    },
  ),
);
