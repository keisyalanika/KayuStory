"use client";

import { AlertCircle, CheckCircle2, X } from "lucide-react";

import { useAdminToast } from "@/hooks/use-admin-toast";
import { cn } from "@/lib/utils";

export function AdminToastViewport() {
  const toasts = useAdminToast((state) => state.toasts);
  const dismiss = useAdminToast((state) => state.dismiss);

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[70] flex w-[min(92vw,380px)] -translate-x-1/2 flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "pointer-events-auto flex items-start gap-2.5 rounded-2xl px-4 py-3 text-xs font-semibold shadow-soft",
            toast.tone === "success"
              ? "bg-sidebar text-sidebar-foreground"
              : "bg-destructive text-destructive-foreground",
          )}
          role="status"
        >
          {toast.tone === "success" ? (
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          )}
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismiss(toast.id)}
            className="opacity-70 transition hover:opacity-100"
            aria-label="Tutup notifikasi"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
