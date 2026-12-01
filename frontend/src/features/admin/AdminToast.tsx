import { Sparkles } from "lucide-react";
import type { AdminState } from "./useAdminState";

export function AdminToast({ admin }: { admin: AdminState }) {
  const { toastMsg } = admin;

  return (
    <>
      {/* Toast Alert */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-2xl bg-foreground px-4 py-3 text-xs font-bold text-background shadow-soft">
          <Sparkles className="size-4 text-amber-400" />
          <span>{toastMsg}</span>
        </div>
      )}
    </>
  );
}
