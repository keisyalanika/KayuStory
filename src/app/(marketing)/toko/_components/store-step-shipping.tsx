"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { useEffect, type ComponentProps } from "react";
import { useForm, useWatch } from "react-hook-form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FieldError } from "@/components/ui/field-error";
import {
  useDistricts,
  useProvinces,
  useRegencies,
  useVillages,
} from "@/hooks/use-regions";
import { useOrderDraft } from "@/hooks/use-order-draft";
import { useShippingRates } from "@/hooks/use-shipping-rates";
import { resolveShippingQuote } from "@/lib/config/shipping";
import { siteConfig } from "@/lib/config/site";
import { cn, rupiah } from "@/lib/utils";
import { checkoutShippingSchema } from "@/lib/zod/checkout";
import type { CheckoutShipping } from "@/types/order";
import type { RegionItem } from "@/types/region";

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

function ShippingSelect({
  id,
  label,
  error,
  hint,
  disabled,
  placeholder,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  disabled?: boolean;
  placeholder: string;
  options: RegionItem[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className="block text-[11px] font-bold uppercase text-muted-foreground"
      >
        {label}
      </label>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger
          id={id}
          type="button"
          className="w-full text-sm"
          aria-label={label}
          aria-invalid={Boolean(error)}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.code} value={option.code}>
              {option.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {hint ? (
        <p className="text-[10px] text-muted-foreground">{hint}</p>
      ) : null}
      <FieldError message={error} />
    </div>
  );
}

export function StoreStepShipping({ onBack }: { onBack: () => void }) {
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
    setValue,
    formState: { errors },
  } = form;

  const watched = useWatch({ control });
  const provinceCode = watched.provinceCode ?? "";
  const cityCode = watched.cityCode ?? "";
  const districtCode = watched.districtCode ?? "";
  const subdistrictCode = watched.subdistrictCode ?? "";

  const provincesQuery = useProvinces();
  const regenciesQuery = useRegencies(provinceCode);
  const districtsQuery = useDistricts(cityCode);
  const villagesQuery = useVillages(districtCode);

  const provinces = provincesQuery.data ?? [];
  const regencies = regenciesQuery.data ?? [];
  const districts = districtsQuery.data ?? [];
  const villages = villagesQuery.data ?? [];
  const shippingRates = useShippingRates();
  const shippingQuote = resolveShippingQuote(
    { provinceCode, cityCode },
    shippingRates,
  );

  useEffect(() => {
    setShipping({
      name: watched.name ?? "",
      phone: watched.phone ?? "",
      street: watched.street ?? "",
      benchmark: watched.benchmark ?? "",
      province: watched.province ?? "",
      provinceCode: watched.provinceCode ?? "",
      city: watched.city ?? "",
      cityCode: watched.cityCode ?? "",
      district: watched.district ?? "",
      districtCode: watched.districtCode ?? "",
      subdistrict: watched.subdistrict ?? "",
      subdistrictCode: watched.subdistrictCode ?? "",
      postalCode: watched.postalCode ?? "",
      courierNote: watched.courierNote ?? "",
    });
  }, [setShipping, watched]);

  useEffect(() => {
    if (!siteConfig.couriers.some((courier) => courier.id === draft.courierId)) {
      setDraft({ courierId: siteConfig.couriers[0]?.id ?? "" });
    }
  }, [draft.courierId, setDraft]);

  const clearAfter = (
    fields: Array<keyof CheckoutShipping>,
  ) => {
    for (const field of fields) {
      setValue(field, "", { shouldValidate: true, shouldDirty: true });
    }
  };

  const handleProvinceChange = (code: string) => {
    const name = provinces.find((item) => item.code === code)?.name ?? "";

    setValue("provinceCode", code, { shouldValidate: true, shouldDirty: true });
    setValue("province", name, { shouldValidate: true, shouldDirty: true });
    clearAfter([
      "cityCode",
      "city",
      "districtCode",
      "district",
      "subdistrictCode",
      "subdistrict",
      "postalCode",
    ]);
  };

  const handleCityChange = (code: string) => {
    const name = regencies.find((item) => item.code === code)?.name ?? "";

    setValue("cityCode", code, { shouldValidate: true, shouldDirty: true });
    setValue("city", name, { shouldValidate: true, shouldDirty: true });
    clearAfter([
      "districtCode",
      "district",
      "subdistrictCode",
      "subdistrict",
      "postalCode",
    ]);
  };

  const handleDistrictChange = (code: string) => {
    const name = districts.find((item) => item.code === code)?.name ?? "";

    setValue("districtCode", code, { shouldValidate: true, shouldDirty: true });
    setValue("district", name, { shouldValidate: true, shouldDirty: true });
    clearAfter(["subdistrictCode", "subdistrict", "postalCode"]);
  };

  const handleVillageChange = (code: string) => {
    const village = villages.find((item) => item.code === code);

    setValue("subdistrictCode", code, {
      shouldValidate: true,
      shouldDirty: true,
    });
    setValue("subdistrict", village?.name ?? "", {
      shouldValidate: true,
      shouldDirty: true,
    });
    setValue("postalCode", village?.postalCode ?? "", {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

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
        <ShippingSelect
          id="shipping-province"
          label="Provinsi *"
          placeholder={
            provincesQuery.isLoading ? "Memuat provinsi..." : "Pilih provinsi"
          }
          disabled={provincesQuery.isLoading}
          options={provinces}
          value={provinceCode}
          onChange={handleProvinceChange}
          hint={
            provincesQuery.isError
              ? "Gagal memuat provinsi. Coba muat ulang halaman."
              : undefined
          }
          error={errors.provinceCode?.message}
        />
        <ShippingSelect
          id="shipping-city"
          label="Kota / Kabupaten *"
          placeholder={
            !provinceCode
              ? "Pilih provinsi dulu"
              : regenciesQuery.isLoading
                ? "Memuat kota/kabupaten..."
                : "Pilih kota/kabupaten"
          }
          disabled={!provinceCode || regenciesQuery.isLoading}
          options={regencies}
          value={cityCode}
          onChange={handleCityChange}
          hint={
            regenciesQuery.isError
              ? "Gagal memuat kota/kabupaten."
              : undefined
          }
          error={errors.cityCode?.message}
        />
        <ShippingSelect
          id="shipping-district"
          label="Kecamatan *"
          placeholder={
            !cityCode
              ? "Pilih kota/kabupaten dulu"
              : districtsQuery.isLoading
                ? "Memuat kecamatan..."
                : "Pilih kecamatan"
          }
          disabled={!cityCode || districtsQuery.isLoading}
          options={districts}
          value={districtCode}
          onChange={handleDistrictChange}
          hint={
            districtsQuery.isError ? "Gagal memuat kecamatan." : undefined
          }
          error={errors.districtCode?.message}
        />
        <ShippingSelect
          id="shipping-subdistrict"
          label="Kelurahan / Desa *"
          placeholder={
            !districtCode
              ? "Pilih kecamatan dulu"
              : villagesQuery.isLoading
                ? "Memuat kelurahan..."
                : "Pilih kelurahan/desa"
          }
          disabled={!districtCode || villagesQuery.isLoading}
          options={villages}
          value={subdistrictCode}
          onChange={handleVillageChange}
          hint={villagesQuery.isError ? "Gagal memuat kelurahan." : undefined}
          error={errors.subdistrictCode?.message}
        />
        <ShippingField
          id="shipping-postal"
          label="Kode Pos (5 Digit) *"
          placeholder="Otomatis dari kelurahan"
          maxLength={5}
          inputMode="numeric"
          hint="Terisi otomatis dari kelurahan. Bisa dikoreksi bila perlu."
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
                <span className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">{courier.name}</span>
                  <span className="text-xs font-bold text-primary">
                    {shippingQuote ? rupiah(shippingQuote.cost) : "Pilih wilayah"}
                  </span>
                </span>
                <span className="mt-1 block text-[11px] text-muted-foreground">
                  Estimasi sampai: {courier.est}
                </span>
                {shippingQuote ? (
                  <span className="mt-1 block text-[10px] font-semibold text-accent">
                    Zona {shippingQuote.label}
                  </span>
                ) : null}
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
