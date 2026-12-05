"use client";

import { Loader2, Truck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { useAdminOrderActions } from "@/hooks/use-admin-order-actions";

export function OrderResiForm({
  orderId,
  initialResi,
}: {
  orderId: string;
  initialResi: string;
}) {
  const { saveResi } = useAdminOrderActions();
  const [resi, setResi] = useState(initialResi);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = resi.trim();

    if (value.length === 0) {
      return;
    }

    saveResi.mutate({ orderId, resi: value });
  };

  return (
    <div className="space-y-3 rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-center gap-1.5 text-sm font-bold">
        <Truck className="size-4 text-primary" aria-hidden="true" />
        Input / Perbarui Nomor Resi
      </div>

      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          value={resi}
          onChange={(event) => setResi(event.target.value.toUpperCase())}
          placeholder="Cth: JNE88291038"
          className="input py-2 font-mono text-xs font-bold uppercase"
        />
        <button
          type="submit"
          disabled={saveResi.isPending || resi.trim().length === 0}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-wood px-4 py-2.5 text-xs font-bold text-primary-foreground shadow-xs transition hover:opacity-95 disabled:opacity-60"
        >
          {saveResi.isPending ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
          ) : null}
          {saveResi.isPending ? "Menyimpan…" : "Simpan Resi"}
        </button>
      </form>

      <p className="text-[10px] text-muted-foreground">
        Menyimpan resi otomatis mengubah status pesanan menjadi{" "}
        <b>Dikirim</b>.
      </p>

      {saveResi.error ? (
        <p className="text-[10px] font-semibold text-destructive">
          {saveResi.error.message}
        </p>
      ) : null}
    </div>
  );
}
