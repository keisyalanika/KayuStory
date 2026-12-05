"use client";

import { create } from "zustand";

type ToastTone = "success" | "error";

type ToastItem = {
  id: string;
  message: string;
  tone: ToastTone;
};

type ToastState = {
  toasts: ToastItem[];
  push: (message: string, tone?: ToastTone) => void;
  dismiss: (id: string) => void;
};

export const useAdminToast = create<ToastState>((set, get) => ({
  toasts: [],
  push: (message, tone = "success") => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;

    set((state) => ({
      toasts: [...state.toasts, { id, message, tone }],
    }));

    setTimeout(() => {
      get().dismiss(id);
    }, 4000);
  },
  dismiss: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    })),
}));
