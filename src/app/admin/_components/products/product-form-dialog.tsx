"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Plus, Trash2 } from "lucide-react";
import {
  Controller,
  useFieldArray,
  useForm,
} from "react-hook-form";
import { useState, type ComponentProps, type ReactNode } from "react";

import { ImageUploadField } from "@/components/shared/image-upload-field";
import { Dialog } from "@/components/ui/dialog";
import { FieldError } from "@/components/ui/field-error";
import { useAdminProductActions } from "@/hooks/use-admin-product-actions";
import {
  buildProductDefaults,
  productFormSchema,
  toProductPayload,
  type ProductFormValues,
} from "@/lib/zod/product";
import { cn } from "@/lib/utils";
import type { AdminProduct } from "@/types/product";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <div>
        <h3 className="font-display text-sm font-bold">{title}</h3>
        {description ? (
          <p className="text-[11px] text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

function TextField({
  id,
  label,
  error,
  className,
  ...props
}: ComponentProps<"input"> & {
  id: string;
  label: string;
  error?: string;
}) {
  return (
    <div className={cn("space-y-1", className)}>
      <label
        htmlFor={id}
        className="text-xs font-bold uppercase text-muted-foreground"
      >
        {label}
      </label>
      <input id={id} className="input text-sm" {...props} />
      <FieldError message={error} />
    </div>
  );
}

export function ProductFormDialog({
  product,
  onClose,
}: {
  product: AdminProduct | null;
  onClose: () => void;
}) {
  const { createProduct, updateProduct } = useAdminProductActions();
  const pending = createProduct.isPending || updateProduct.isPending;

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: buildProductDefaults(product),
  });

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = form;

  const colorArray = useFieldArray({ control, name: "colors" });
  const [features, setFeatures] = useState<string[]>(
    () => buildProductDefaults(product).features,
  );

  const syncFeatures = (nextFeatures: string[]) => {
    setFeatures(nextFeatures);
    setValue("features", nextFeatures, { shouldValidate: false });
  };

  const addFeature = () => {
    syncFeatures([...features, ""]);
  };

  const removeFeature = (index: number) => {
    syncFeatures(features.filter((_, featureIndex) => featureIndex !== index));
  };

  const updateFeature = (index: number, value: string) => {
    const nextFeatures = [...features];
    nextFeatures[index] = value;
    syncFeatures(nextFeatures);
  };

  const onSubmit = handleSubmit((values) => {
    const payload = toProductPayload(values);

    if (product) {
      updateProduct.mutate(
        { id: product.id, ...payload },
        { onSuccess: onClose },
      );
      return;
    }

    createProduct.mutate(payload, { onSuccess: onClose });
  });

  return (
    <Dialog
      open
      onClose={onClose}
      title={product ? `Edit Produk #${product.id}` : "Tambah Produk Baru"}
      description={
        product
          ? "Perbarui informasi produk, fitur, dan varian warna."
          : "ID produk baru dibuat otomatis oleh sistem."
      }
      size="xl"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            className="rounded-full border border-border px-4 py-2 text-xs font-semibold transition hover:bg-muted disabled:opacity-60"
          >
            Batal
          </button>
          <button
            type="submit"
            form="product-form"
            disabled={pending}
            className="inline-flex items-center gap-1.5 rounded-full bg-wood px-5 py-2 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95 disabled:opacity-60"
          >
            {pending ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            ) : null}
            {pending
              ? "Menyimpan…"
              : product
                ? "Simpan Perubahan"
                : "Tambah Produk"}
          </button>
        </>
      }
    >
      <form
        id="product-form"
        onSubmit={onSubmit}
        className="space-y-7"
        noValidate
      >
        <Section
          title="Informasi Produk"
          description="Nama, label, dan deskripsi yang tampil di katalog."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              id="name"
              label="Nama Produk"
              placeholder="Spinning Box Premium"
              error={errors.name?.message}
              {...register("name")}
            />
            <TextField
              id="titleFormatted"
              label="Judul Terformat"
              placeholder="Spinning Box Premium"
              error={errors.titleFormatted?.message}
              {...register("titleFormatted")}
            />
            <TextField
              id="tag"
              label="Tag"
              placeholder="Kayu Solid Premium"
              error={errors.tag?.message}
              {...register("tag")}
            />
            <TextField
              id="badge"
              label="Badge"
              placeholder="Best Seller"
              error={errors.badge?.message}
              {...register("badge")}
            />
            <TextField
              id="material"
              label="Material"
              placeholder="100% Kayu Pinus Solid"
              error={errors.material?.message}
              {...register("material")}
            />
            <TextField
              id="capacity"
              label="Kapasitas"
              placeholder="15 foto kenangan"
              error={errors.capacity?.message}
              {...register("capacity")}
            />
            <TextField
              id="charger"
              label="Charger"
              placeholder="Port Type-C"
              error={errors.charger?.message}
              {...register("charger")}
            />
            <TextField
              id="leadTime"
              label="Lead Time"
              placeholder="5–8 hari kerja"
              error={errors.leadTime?.message}
              {...register("leadTime")}
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="description"
              className="text-xs font-bold uppercase text-muted-foreground"
            >
              Deskripsi
            </label>
            <textarea
              id="description"
              rows={4}
              placeholder="Ceritakan keunggulan produk..."
              className="input text-sm"
              {...register("description")}
            />
            <FieldError message={errors.description?.message} />
          </div>
        </Section>

        <Section title="Harga" description="Masukkan angka tanpa titik atau Rp.">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="price"
                className="text-xs font-bold uppercase text-muted-foreground"
              >
                Harga Promo
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-[11px] font-semibold text-muted-foreground">
                  Rp
                </span>
                <input
                  id="price"
                  inputMode="numeric"
                  placeholder="279000"
                  className="input pl-9 text-sm"
                  {...register("price")}
                />
              </div>
              <FieldError message={errors.price?.message} />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="normalPrice"
                className="text-xs font-bold uppercase text-muted-foreground"
              >
                Harga Normal
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-[11px] font-semibold text-muted-foreground">
                  Rp
                </span>
                <input
                  id="normalPrice"
                  inputMode="numeric"
                  placeholder="349000"
                  className="input pl-9 text-sm"
                  {...register("normalPrice")}
                />
              </div>
              <FieldError message={errors.normalPrice?.message} />
            </div>
          </div>
        </Section>

        <Section title="Media Produk" description="Upload ke Cloudinary atau tempel URL manual.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Controller
              control={control}
              name="imageUrl"
              render={({ field }) => (
                <ImageUploadField
                  label="Gambar Utama"
                  value={field.value}
                  onChange={field.onChange}
                  disabled={pending}
                  description="Dipakai di kartu katalog dan halaman toko."
                />
              )}
            />
            <Controller
              control={control}
              name="lineupUrl"
              render={({ field }) => (
                <ImageUploadField
                  label="Gambar Lineup (opsional)"
                  value={field.value}
                  onChange={field.onChange}
                  disabled={pending}
                />
              )}
            />
          </div>
          <FieldError message={errors.imageUrl?.message} />
        </Section>

        <Section
          title="Fitur Produk"
          description="Daftar keunggulan yang tampil dengan ikon centang."
        >
          <div className="space-y-2">
            {features.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border px-3 py-4 text-center text-[11px] text-muted-foreground">
                Belum ada fitur.
              </p>
            ) : (
              features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    value={feature}
                    onChange={(event) =>
                      updateFeature(index, event.target.value)
                    }
                    placeholder={`Fitur ${index + 1}`}
                    className="input text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeFeature(index)}
                    className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive transition hover:bg-destructive/20"
                    aria-label={`Hapus fitur ${index + 1}`}
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))
            )}

            <button
              type="button"
              onClick={addFeature}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold transition hover:bg-muted"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Tambah Fitur
            </button>
          </div>
        </Section>

        <Section
          title="Varian Warna"
          description="Kode warna harus unik dalam satu produk."
        >
          <div className="space-y-3">
            {colorArray.fields.map((field, index) => {
              const colorErrors = errors.colors?.[index];

              return (
                <div
                  key={field.id}
                  className="space-y-3 rounded-2xl border border-border bg-muted/20 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Warna #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => colorArray.remove(index)}
                      className="inline-flex items-center gap-1 rounded-lg bg-destructive/10 px-2 py-1 text-[10px] font-semibold text-destructive transition hover:bg-destructive/20"
                    >
                      <Trash2 className="size-3" aria-hidden="true" />
                      Hapus warna
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                      id={`color-code-${index}`}
                      label="Kode"
                      placeholder="Brown Oak"
                      error={colorErrors?.code?.message}
                      {...register(`colors.${index}.code`)}
                    />
                    <TextField
                      id={`color-name-${index}`}
                      label="Nama"
                      placeholder="Brown Oak"
                      error={colorErrors?.name?.message}
                      {...register(`colors.${index}.name`)}
                    />
                    <TextField
                      id={`color-label-${index}`}
                      label="Label Tampilan"
                      placeholder="Cokelat Natural"
                      error={colorErrors?.label?.message}
                      {...register(`colors.${index}.label`)}
                    />
                    <TextField
                      id={`color-tone-${index}`}
                      label="Tone"
                      placeholder="Cokelat Natural"
                      error={colorErrors?.tone?.message}
                      {...register(`colors.${index}.tone`)}
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label
                        htmlFor={`color-hex-${index}`}
                        className="text-xs font-bold uppercase text-muted-foreground"
                      >
                        Hex Warna
                      </label>
                      <div className="flex items-center gap-2">
                        <Controller
                          control={control}
                          name={`colors.${index}.hex`}
                          render={({ field: hexField }) => {
                            const pickerValue = /^#[0-9a-fA-F]{6}$/.test(
                              hexField.value,
                            )
                              ? hexField.value
                              : "#7A593B";

                            return (
                              <>
                                <input
                                  type="color"
                                  value={pickerValue}
                                  onChange={(event) =>
                                    hexField.onChange(event.target.value)
                                  }
                                  className="h-9 w-12 shrink-0 cursor-pointer rounded-lg border border-border bg-card p-1"
                                  aria-label={`Pilih warna ${index + 1}`}
                                />
                                <input
                                  id={`color-hex-${index}`}
                                  value={hexField.value}
                                  onChange={hexField.onChange}
                                  onBlur={hexField.onBlur}
                                  name={hexField.name}
                                  ref={hexField.ref}
                                  placeholder="#7A593B"
                                  className="input font-mono text-sm"
                                />
                              </>
                            );
                          }}
                        />
                      </div>
                      <FieldError message={colorErrors?.hex?.message} />
                    </div>

                    <TextField
                      id={`color-border-${index}`}
                      label="Hex Border (opsional)"
                      placeholder="#5E4228"
                      error={colorErrors?.borderHex?.message}
                      {...register(`colors.${index}.borderHex`)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor={`color-description-${index}`}
                      className="text-xs font-bold uppercase text-muted-foreground"
                    >
                      Deskripsi Warna
                    </label>
                    <textarea
                      id={`color-description-${index}`}
                      rows={2}
                      placeholder="Nuansa serat kayu cokelat natural..."
                      className="input text-sm"
                      {...register(`colors.${index}.description`)}
                    />
                    <FieldError message={colorErrors?.description?.message} />
                  </div>

                  <Controller
                    control={control}
                    name={`colors.${index}.imageUrl`}
                    render={({ field: imageField }) => (
                      <ImageUploadField
                        label="Gambar Warna (opsional)"
                        value={imageField.value}
                        onChange={imageField.onChange}
                        disabled={pending}
                        previewClassName="aspect-square max-w-[160px]"
                      />
                    )}
                  />
                </div>
              );
            })}

            <button
              type="button"
              onClick={() =>
                colorArray.append({
                  code: "",
                  name: "",
                  label: "",
                  hex: "#7A593B",
                  borderHex: "",
                  tone: "",
                  description: "",
                  imageUrl: "",
                })
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold transition hover:bg-muted"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Tambah Warna
            </button>
          </div>
        </Section>
      </form>
    </Dialog>
  );
}
