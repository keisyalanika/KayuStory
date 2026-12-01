import { CheckCircle2 } from "lucide-react";
import type { TokoReadyState } from "./useTokoState";

export function TokoToast({ toko }: { toko: TokoReadyState }) {
  const { toastMsg } = toko;

  return (
    <>
      {/* Toast Alert */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-2xl bg-foreground px-4 py-3 text-xs font-semibold text-background shadow-soft">
          <CheckCircle2 className="size-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}
    </>
  );
}
