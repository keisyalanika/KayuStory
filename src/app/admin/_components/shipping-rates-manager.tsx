"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Save, Truck } from "lucide-react";
import { useState } from "react";

import { useAdminToast } from "@/hooks/use-admin-toast";
import { useTRPC } from "@/lib/api/trpc";
import {
  getShippingZone,
  type ShippingZoneId,
} from "@/lib/config/shipping";
import { rupiah } from "@/lib/utils";
import type { ShippingRateRow } from "@/types/shipping";

function ShippingRatesForm({
  initialRates,
  onSave,
  saving,
}: {
  initialRates: ShippingRateRow[];
  onSave: (rates: ShippingRateRow[]) => void;
  saving: boolean;
}) {
  const [rates, setRates] = useState(initialRates);
  const fixedRates = rates.filter(
    (rate) => getShippingZone(rate.id).kind === "fixed",
  );
  const distanceRates = rates.filter(
    (rate) => getShippingZone(rate.id).kind === "distance",
  );

  const updateFixed = (id: ShippingZoneId, value: number) => {
    setRates((current) =>
      current.map((rate) =>
        rate.id === id
          ? { ...rate, minCost: value, maxCost: value }
          : rate,
      ),
    );
  };

  const updateRange = (
    id: ShippingZoneId,
    field: "minCost" | "maxCost",
    value: number,
  ) => {
    setRates((current) =>
      current.map((rate) =>
        rate.id === id ? { ...rate, [field]: value } : rate,
      ),
    );
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSave(rates);
      }}
      className="space-y-6"
    >
      <section className="rounded-3xl border border-border bg-card p-5 shadow-soft">
        <div className="flex items-center gap-2">
          <Truck className="size-4 text-primary" aria-hidden="true" />
          <h2 className="font-display text-base font-bold">
            Ongkir Tetap per Zona
          </h2>
        </div>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Harga berlaku sama untuk semua wilayah dalam zona tersebut.
        </p>

        <div className="mt-4 space-y-3">
          {fixedRates.map((rate) => (
            <div
              key={rate.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-muted/20 px-4 py-3"
            >
              <div>
                <div className="text-xs font-bold">{rate.label}</div>
                <div className="text-[10px] text-muted-foreground">
                  {rupiah(rate.minCost)}
                </div>
              </div>
              <label className="flex items-center gap-2 text-[11px] font-semibold text-muted-foreground">
                Rp
                <input
                  type="number"
                  min={0}
                  max={10000000}
                  step={1000}
                  value={rate.minCost}
                  onChange={(event) =>
                    updateFixed(rate.id, Number(event.target.value))
                  }
                  className="input w-32 text-right font-mono text-xs"
                />
              </label>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-card p-5 shadow-soft">
        <div className="flex items-center gap-2">
          <Truck className="size-4 text-primary" aria-hidden="true" />
          <h2 className="font-display text-base font-bold">
            Ongkir Berdasarkan Jarak
          </h2>
        </div>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Harga dihitung otomatis dari jarak kabupaten/kota ke Jakarta, dibatasi
          oleh harga minimal dan maksimal.
        </p>

        <div className="mt-4 space-y-3">
          {distanceRates.map((rate) => (
            <div
              key={rate.id}
              className="space-y-2 rounded-2xl border border-border bg-muted/20 px-4 py-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold">{rate.label}</div>
                <div className="text-[10px] text-muted-foreground">
                  {rupiah(rate.minCost)} – {rupiah(rate.maxCost)}
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="flex items-center gap-2 text-[11px] font-semibold text-muted-foreground">
                  Min
                  <input
                    type="number"
                    min={0}
                    max={10000000}
                    step={1000}
                    value={rate.minCost}
                    onChange={(event) =>
                      updateRange(
                        rate.id,
                        "minCost",
                        Number(event.target.value),
                      )
                    }
                    className="input w-full text-right font-mono text-xs"
                  />
                </label>
                <label className="flex items-center gap-2 text-[11px] font-semibold text-muted-foreground">
                  Max
                  <input
                    type="number"
                    min={0}
                    max={10000000}
                    step={1000}
                    value={rate.maxCost}
                    onChange={(event) =>
                      updateRange(
                        rate.id,
                        "maxCost",
                        Number(event.target.value),
                      )
                    }
                    className="input w-full text-right font-mono text-xs"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[10px] text-muted-foreground">
          Perubahan langsung dipakai saat pelanggan memilih wilayah pengiriman.
        </p>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-wood px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95 disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-3.5" aria-hidden="true" />
          )}
          {saving ? "Menyimpan..." : "Simpan Pengaturan"}
        </button>
      </div>
    </form>
  );
}

export function ShippingRatesManager() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const pushToast = useAdminToast((state) => state.push);
  const ratesQuery = useQuery({
    ...trpc.admin.shippingRates.queryOptions(),
    staleTime: 30_000,
  });
  const updateMutation = useMutation(
    trpc.admin.updateShippingRates.mutationOptions({
      onSuccess: () => {
        pushToast("Pengaturan ongkir berhasil disimpan.");
        void queryClient.invalidateQueries();
      },
      onError: (error) => {
        pushToast(error.message, "error");
      },
    }),
  );

  if (ratesQuery.isLoading) {
    return (
      <div className="flex items-center justify-center rounded-3xl border border-border bg-card p-12 text-sm text-muted-foreground shadow-soft">
        <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" />
        Memuat pengaturan ongkir...
      </div>
    );
  }

  if (ratesQuery.isError) {
    return (
      <div className="rounded-3xl border border-destructive/30 bg-destructive/10 p-6 text-sm font-semibold text-destructive">
        Gagal memuat pengaturan ongkir: {ratesQuery.error.message}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
        <h1 className="font-display text-xl font-bold">
          Pengaturan Ongkir per Wilayah
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Atur harga ongkir untuk setiap zona. Zona Sulawesi dan Kalimantan
          dihitung dari jarak, sehingga memakai harga minimal dan maksimal.
        </p>
      </div>

      <ShippingRatesForm
        key={ratesQuery.dataUpdatedAt}
        initialRates={ratesQuery.data ?? []}
        saving={updateMutation.isPending}
        onSave={(rates) =>
          updateMutation.mutate({
            rates: rates.map(({ id, minCost, maxCost }) => ({
              id,
              minCost,
              maxCost,
            })),
          })
        }
      />
    </div>
  );
}
