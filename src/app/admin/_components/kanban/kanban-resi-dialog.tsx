"use client";

import { Loader2, Truck } from "lucide-react";
import { useState } from "react";

import { Dialog } from "@/components/ui/dialog";
import { useAdminOrderActions } from "@/hooks/use-admin-order-actions";
import type { AdminOrder } from "@/types/admin";

export function KanbanResiDialog({
  order,
  onClose,
  onSaved,
}: {
  order: AdminOrder;
  onClose: () => void;
  onSaved: (resi: string) => void;
}) {
  const { saveResi } = useAdminOrderActions();
  const [resi, setResi] = useState(order.resi);

  const handleSave = () => {
    const value = resi.trim().toUpperCase();

    if (value.length === 0) {
      return;
    }

    saveResi.mutate(
      { orderId: order.id, resi: value },
      {
        onSuccess: () => {
          onSaved(value);
          onClose();
        },
      },
    );
  };

  return (
    <Dialog
      open
      onClose={onClose}
      title={order.resi ? "Ubah Resi Pengiriman" : "Update Resi Pengiriman"}
      description={`Pesanan ${order.id} · ${order.customerName}`}
      size="sm"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={saveResi.isPending}
            className="rounded-full border border-border px-4 py-2 text-xs font-semibold transition hover:bg-muted disabled:opacity-60"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saveResi.isPending || resi.trim().length === 0}
            className="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-2 text-xs font-bold text-primary-foreground transition hover:opacity-95 disabled:opacity-60"
          >
            {saveResi.isPending ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Truck className="size-3.5" aria-hidden="true" />
            )}
            {saveResi.isPending ? "Menyimpan…" : "Simpan Resi"}
          </button>
        </>
      }
    >
      <div className="space-y-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 p-3 text-xs">
          <Truck className="size-4 text-primary" aria-hidden="true" />
          <div>
            <div className="font-semibold">{order.courier || "Kurir"}</div>
            <div className="text-[10px] text-muted-foreground">
              Status pesanan: {order.status}
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="kanban-resi"
            className="text-xs font-bold uppercase text-muted-foreground"
          >
            Nomor Resi
          </label>
          <input
            id="kanban-resi"
            value={resi}
            onChange={(event) => setResi(event.target.value.toUpperCase())}
            placeholder="Cth: JNE88291038"
            className="input py-2 font-mono text-sm font-bold uppercase"
            autoFocus
          />
        </div>

        <p className="text-[10px] text-muted-foreground">
          Menyimpan resi tetap mempertahankan status <b>Dikirim</b> dan
          menambahkan log pesanan.
        </p>

        {saveResi.error ? (
          <p className="text-[10px] font-semibold text-destructive">
            {saveResi.error.message}
          </p>
        ) : null}
      </div>
    </Dialog>
  );
}
