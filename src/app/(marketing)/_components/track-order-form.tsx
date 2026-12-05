"use client";

import { Search } from "lucide-react";

import { useTrackOrderForm } from "@/hooks/use-track-order-form";
import { rupiah } from "@/lib/utils";

export function TrackOrderForm({
  defaultOrderId,
}: {
  defaultOrderId: string;
}) {
  const { form, onSubmit, trackMutation } = useTrackOrderForm();
  const {
    register,
    formState: { errors },
  } = form;

  const order = trackMutation.data;
  const isNotFound = trackMutation.isSuccess && !order;

  return (
    <div className="mx-auto max-w-lg space-y-4 pt-2">
      <form
        onSubmit={onSubmit}
        className="flex flex-col items-center gap-3 sm:flex-row"
      >
        <div className="relative w-full">
          <Search
            className="absolute left-3.5 top-3.5 size-4 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder={`Masukkan Kode Pesanan (cth: ${defaultOrderId})`}
            className="input py-2.5 pl-10 font-mono text-xs font-bold uppercase"
            aria-invalid={Boolean(errors.code)}
            {...register("code")}
          />
          {errors.code ? (
            <p className="mt-1 text-left text-[10px] font-semibold text-destructive">
              {errors.code.message}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={trackMutation.isPending}
          className="w-full whitespace-nowrap rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95 disabled:opacity-60 sm:w-auto"
        >
          {trackMutation.isPending ? "Mencari…" : "Lacak Pesanan →"}
        </button>
      </form>

      {trackMutation.isError ? (
        <p className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs font-semibold text-destructive">
          Gagal melacak pesanan. Silakan coba lagi.
        </p>
      ) : null}

      {isNotFound ? (
        <p className="rounded-2xl border border-border bg-card px-4 py-3 text-xs text-muted-foreground">
          Kode pesanan tidak ditemukan. Pastikan kode sudah benar, contoh:{" "}
          <b>{defaultOrderId}</b>.
        </p>
      ) : null}

      {order ? (
        <div className="space-y-4 rounded-3xl border border-border bg-card p-5 text-left shadow-soft">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="font-mono text-sm font-bold text-foreground">
                {order.id}
              </div>
              <div className="text-xs text-muted-foreground">
                {order.productName} · {order.customerName}
              </div>
            </div>
            <span className="rounded-full border border-border bg-secondary px-3 py-1 text-[10px] font-bold text-primary">
              {order.status}
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">
                Total
              </dt>
              <dd className="font-semibold text-foreground">
                {rupiah(order.total)}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">
                Kurir
              </dt>
              <dd className="font-semibold text-foreground">{order.courier}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">
                Resi
              </dt>
              <dd className="font-semibold text-foreground">
                {order.resi ?? "Belum tersedia"}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">
                Tanggal Pesan
              </dt>
              <dd className="font-semibold text-foreground">
                {order.orderedAt}
              </dd>
            </div>
          </dl>

          {order.logs.length > 0 ? (
            <ol className="space-y-2 border-t border-border pt-3">
              {order.logs.map((log, index) => (
                <li
                  key={`${log.time}-${index}`}
                  className="flex gap-3 text-xs"
                >
                  <span className="w-20 shrink-0 text-[10px] font-semibold text-muted-foreground">
                    {log.time}
                  </span>
                  <span className="text-foreground/80">{log.message}</span>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
