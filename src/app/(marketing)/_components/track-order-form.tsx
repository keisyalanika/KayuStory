"use client";

import { Search } from "lucide-react";

import { useTrackOrderForm } from "@/hooks/use-track-order-form";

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

  const isNotFound = trackMutation.isSuccess && !trackMutation.data;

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
    </div>
  );
}
