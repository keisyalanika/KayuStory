"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { useEffect, type ComponentProps } from "react";
import { useForm, useWatch } from "react-hook-form";

import { FieldError } from "@/components/ui/field-error";
import { useOrderDraft } from "@/hooks/use-order-draft";
import { siteConfig } from "@/lib/config/site";
import {
  checkoutShippingSchema,
} from "@/lib/zod/checkout";
import { cn, rupiah } from "@/lib/utils";
import type { CheckoutShipping } from "@/types/order";

function ShippingField({
  id,
  label,
  error,
  hint,
  className,
  ...props
}: ComponentProps<"input"> & {
  id: string;
  label: string;
  error?: string;
  hint?: string;
}) {
  return (
    <div className={cn("space-y-1", className)}>
      <label
        htmlFor={id}
        className="block text-[11px] font-bold uppercase text-muted-foreground"
      >
        {label}
      </label>
      <input id={id} className="input text-sm" {...props} />
      {hint ? (
        <p className="text-[10px] text-muted-foreground">{hint}</p>
      ) : null}
      <FieldError message={error} />
    </div>
  );
}

export function StoreStepShipping({
  onBack,
}: {
  onBack: () => void;
}) {
  const draft = useOrderDraft((state) => state.draft);
  const setShipping = useOrderDraft((state) => state.setShipping);
  const setDraft = useOrderDraft((state) => state.setDraft);
  const setStep = useOrderDraft((state) => state.setStep);

  const form = useForm<CheckoutShipping>({
    resolver: zodResolver(checkoutShippingSchema),
    defaultValues: draft.shipping,
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = form;

  const watched = useWatch({ control });

  useEffect(() => {
    setShipping({
      name: watched.name ?? "",
      phone: watched.phone ?? "",
      street: watched.street ?? "",
      benchmark: watched.benchmark ?? "",
      province: watched.province ?? "",
      city: watched.city ?? "",
      district: watched.district ?? "",
      subdistrict: watched.subdistrict ?? "",
      postalCode: watched.postalCode ?? "",
      courierNote: watched.courierNote ?? "",
    });
  }, [setShipping, watched]);

  const onSubmit = handleSubmit((values) => {
    setShipping(values);
    setStep(2);
  });

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div>
        <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          Langkah 2 dari 3
        </div>
        <h2 className="font-display text-2xl font-bold">
          Alamat Pengiriman Lengkap
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Lengkapi alamat dan patokan rumah agar kurir tidak tersasar.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <ShippingField
          id="shipping-name"
          label="Nama Lengkap Penerima *"
          placeholder="Cth: Keisya Lanika"
          error={errors.name?.message}
          {...register("name")}
        />
        <ShippingField
          id="shipping-phone"
          label="Nomor WhatsApp / HP Aktif *"
          placeholder="Cth: 081234567890"
          hint="Kurir akan menghubungi nomor ini saat paket tiba."
          error={errors.phone?.message}
          {...register("phone")}
        />
      </div>

      <ShippingField
        id="shipping-street"
        label="Alamat Jalan & Nomor Rumah / RT / RW *"
        placeholder="Cth: Jl. Soekarno Hatta No. 45, RT 03 / RW 07"
        error={errors.street?.message}
        {...register("street")}
      />

      <div className="space-y-2 rounded-2xl border-2 border-amber-400/70 bg-amber-500/10 p-4">
        <label
          htmlFor="shipping-benchmark"
          className="flex items-center gap-1.5 text-[11px] font-bold uppercase"
        >
          <MapPin className="size-4 text-amber-500" aria-hidden="true" />
          Patokan Lokasi Rumah (Penting) *
        </label>
        <input
          id="shipping-benchmark"
          placeholder="Cth: Pagar hitam kayu, seberang Indomaret Lowokwaru"
          className="input bg-card text-sm"
          {...register("benchmark")}
        />
        <p className="text-[10px] text-muted-foreground">
          Tuliskan warna pagar, seberang toko, masjid, pos satpam, atau ciri khas
          sekitar.
        </p>
        <FieldError message={errors.benchmark?.message} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <ShippingField
          id="shipping-province"
          label="Provinsi *"
          placeholder="Cth: Jawa Timur"
          error={errors.province?.message}
          {...register("province")}
        />
        <ShippingField
          id="shipping-city"
          label="Kota / Kabupaten *"
          placeholder="Cth: Kota Malang"
          error={errors.city?.message}
          {...register("city")}
        />
        <ShippingField
          id="shipping-district"
          label="Kecamatan *"
          placeholder="Cth: Lowokwaru"
          error={errors.district?.message}
          {...register("district")}
        />
        <ShippingField
          id="shipping-subdistrict"
          label="Kelurahan / Desa *"
          placeholder="Cth: Jatimulyo"
          error={errors.subdistrict?.message}
          {...register("subdistrict")}
        />
        <ShippingField
          id="shipping-postal"
          label="Kode Pos (5 Digit) *"
          placeholder="Cth: 65141"
          maxLength={5}
          inputMode="numeric"
          className="[&_input]:font-mono"
          error={errors.postalCode?.message}
          {...register("postalCode")}
        />
        <ShippingField
          id="shipping-note"
          label="Catatan untuk Kurir (Opsional)"
          placeholder="Cth: Titip di pos satpam bila rumah sepi"
          error={errors.courierNote?.message}
          {...register("courierNote")}
        />
      </div>

      <div>
        <span className="mb-2 block text-[11px] font-bold uppercase text-muted-foreground">
          Pilihan Ekspedisi
        </span>
        <div className="grid gap-3 sm:grid-cols-3">
          {siteConfig.couriers.map((courier) => {
            const active = draft.courierId === courier.id;

            return (
              <button
                key={courier.id}
                type="button"
                onClick={() => setDraft({ courierId: courier.id })}
                className={cn(
                  "rounded-2xl border-2 p-3.5 text-left transition",
                  active
                    ? "border-primary bg-primary/5 shadow-xs ring-1 ring-primary/30"
                    : "border-border bg-card hover:bg-secondary",
                )}
              >
                <span className="flex items-center justify-between">
                  <span className="text-xs font-bold">{courier.name}</span>
                  <span className="text-xs font-bold text-primary">
                    {rupiah(courier.price)}
                  </span>
                </span>
                <span className="mt-1 block text-[11px] text-muted-foreground">
                  Estimasi sampai: {courier.est}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-semibold transition hover:bg-muted"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Sebelumnya
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95"
        >
          Lanjut ke Pembayaran
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
