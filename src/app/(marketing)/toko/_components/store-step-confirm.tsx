/* eslint-disable @next/next/no-img-element */
"use client";

import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Info,
  Loader2,
  MapPin,
  RefreshCw,
  ShoppingBag,
  Trash2,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { OrderStatusBadge } from "@/components/shared/order-status-badge";
import { CropPhotoButton } from "@/components/shared/crop-photo-button";
import { OrderPhotoCarousel } from "@/components/shared/order-photo-carousel";
import { EngravingPreview } from "@/components/shared/engraving/engraving-preview";
import { useCheckout } from "@/hooks/use-checkout";
import { useMidtransSnap } from "@/hooks/use-midtrans-snap";
import { useOrderDraft } from "@/hooks/use-order-draft";
import { useOrderHistory } from "@/hooks/use-order-history";
import { useShippingRates } from "@/hooks/use-shipping-rates";
import { calculateTotals } from "@/lib/checkout";
import { midtransPaymentMethod } from "@/lib/config/payment";
import { cn, rupiah } from "@/lib/utils";
import { checkoutSchema } from "@/lib/zod/checkout";
import type { Product } from "@/types/product";

function ReviewRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 text-xs">
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <span className="text-right font-medium text-foreground">
        {value || "-"}
      </span>
    </div>
  );
}

export function StoreStepConfirm({
  product,
  selectedColor,
  onBack,
  onOpenHistory,
}: {
  product: Product;
  selectedColor: string;
  onBack: () => void;
  onOpenHistory: () => void;
}) {
  const router = useRouter();
  const draft = useOrderDraft((state) => state.draft);
  const setDraft = useOrderDraft((state) => state.setDraft);
  const startNewOrder = useOrderDraft((state) => state.startNewOrder);
  const { createOrder, confirmPayment, createSnap, syncStatus, deleteOrder } =
    useCheckout();
  const removeHistoryItem = useOrderHistory((state) => state.removeItem);
  const {
    enabled: midtransEnabled,
    openSnap,
  } = useMidtransSnap();
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const shippingRates = useShippingRates();

  const totals = calculateTotals(product, {
    productionSpeed: draft.productionSpeed,
    grafirOption: draft.grafirOption,
    courierId: draft.courierId,
    shipping: draft.shipping,
    shippingRates,
  });

  const pendingOrder = draft.pendingOrder;
  const syncStatusMutate = syncStatus.mutate;
  const address = [
    draft.shipping.street,
    draft.shipping.subdistrict,
    draft.shipping.district,
    draft.shipping.city,
    draft.shipping.province,
    draft.shipping.postalCode,
  ]
    .filter((part) => part.trim().length > 0)
    .join(", ");
  const paymentLabel = midtransEnabled ? "Pembayaran Online" : "QRIS (Demo)";
  const showEngravingPreview =
    totals.grafirCost > 0 && Boolean(draft.engraving);

  const previewAside = (
    <aside className="space-y-5 lg:sticky lg:top-24">
      <div className="rounded-3xl border border-border bg-card p-4 shadow-soft">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold">Preview Foto</h3>
          <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[9px] font-bold text-primary">
            {draft.photos.length} foto
          </span>
        </div>
        <OrderPhotoCarousel
          photos={draft.photos}
          fallback={product.imageUrl}
          alt={product.name}
          aspect="square"
          fit="contain"
          dark
          cropAction={(photo, index) => (
            <CropPhotoButton
              photo={photo}
              title={`Atur Posisi Foto ${index + 1}`}
              onSave={(url) =>
                setDraft({
                  photos: draft.photos.map((item, itemIndex) =>
                    itemIndex === index ? url : item,
                  ),
                })
              }
            />
          )}
        />
        <p className="mt-2 text-[10px] text-muted-foreground">
          Geser untuk melihat semua foto yang akan dicetak.
        </p>
      </div>

      {showEngravingPreview ? (
        <div className="rounded-3xl border border-border bg-card p-4 shadow-soft">
          <h3 className="mb-3 font-display text-base font-bold">
            Preview Ukiran
          </h3>
          <div className="rounded-2xl border border-border bg-muted/20 p-2">
            <EngravingPreview
              design={draft.engraving}
              className="rounded-xl"
            />
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground">
            Ukiran hitam pada tutup kayu sesuai desain di atas.
          </p>
        </div>
      ) : null}
    </aside>
  );

  const updatePendingStatus = (
    status: string,
    transactionStatus?: string,
  ) => {
    if (!pendingOrder) {
      return;
    }

    if (
      status === pendingOrder.status &&
      transactionStatus === pendingOrder.transactionStatus
    ) {
      return;
    }

    setDraft({
      pendingOrder: {
        ...pendingOrder,
        status,
        transactionStatus,
      },
    });
  };

  const handleSyncStatus = () => {
    if (!pendingOrder) {
      return;
    }

    setError(null);

    syncStatus.mutate(
      { code: pendingOrder.code, phone: draft.shipping.phone },
      {
        onSuccess: (data) =>
          updatePendingStatus(
            data.status,
            data.transactionStatus ?? undefined,
          ),
        onError: (syncError) => setError(syncError.message),
      },
    );
  };

  useEffect(() => {
    if (
      !midtransEnabled ||
      !pendingOrder ||
      pendingOrder.status !== "Menunggu Bayar"
    ) {
      return;
    }

    const timer = setInterval(() => {
      syncStatusMutate(
        { code: pendingOrder.code, phone: draft.shipping.phone },
        {
          onSuccess: (data) => {
            const nextTransactionStatus = data.transactionStatus ?? undefined;

            if (
              data.status !== pendingOrder.status ||
              nextTransactionStatus !== pendingOrder.transactionStatus
            ) {
              setDraft({
                pendingOrder: {
                  ...pendingOrder,
                  status: data.status,
                  transactionStatus: nextTransactionStatus,
                },
              });
            }
          },
        },
      );
    }, 10000);

    return () => clearInterval(timer);
  }, [
    draft.shipping.phone,
    midtransEnabled,
    pendingOrder,
    setDraft,
    syncStatusMutate,
  ]);

  const handleCreateOrder = () => {
    setError(null);

    const payload = {
      productId: product.id,
      variantColor: selectedColor,
      moment: draft.moment,
      isNeedPreview: draft.isNeedPreview,
      productionSpeed: draft.productionSpeed,
      grafirOption: draft.grafirOption,
      engraving: draft.engraving,
      courierId: draft.courierId,
      paymentMethod: midtransEnabled ? midtransPaymentMethod : "QRIS",
      photos: draft.photos,
      shipping: draft.shipping,
    };

    const parsed = checkoutSchema.safeParse(payload);

    if (!parsed.success) {
      setError(
        parsed.error.issues[0]?.message ??
          "Data pesanan belum lengkap. Periksa kembali.",
      );
      return;
    }

    createOrder.mutate(parsed.data, {
      onSuccess: (data) => {
        setDraft({
          pendingOrder: {
            code: data.id,
            total: data.total,
            productName: data.productName,
            paymentMethod: payload.paymentMethod,
            status: data.status,
            productId: product.id,
            productImageUrl: product.imageUrl,
            subtotal: totals.subtotal,
            variantColor: selectedColor,
          },
        });
        router.push(`/pesanan/${data.id}`);
        router.refresh();
      },
    });
  };

  const handlePayWithSnap = () => {
    if (!pendingOrder) {
      return;
    }

    setError(null);

    createSnap.mutate(
      { code: pendingOrder.code, phone: draft.shipping.phone },
      {
        onSuccess: (data) => {
          openSnap(data.token, {
            onSuccess: () => handleSyncStatus(),
            onPending: () => handleSyncStatus(),
            onError: () => {
              setError("Pembayaran gagal atau dibatalkan. Silakan coba lagi.");
              handleSyncStatus();
            },
            onClose: () => {
              setError("Popup pembayaran ditutup sebelum selesai.");
              handleSyncStatus();
            },
          });
        },
        onError: (snapError) => setError(snapError.message),
      },
    );
  };

  const handleConfirmPayment = () => {
    if (!pendingOrder) {
      return;
    }

    setError(null);

    confirmPayment.mutate(
      { code: pendingOrder.code, phone: draft.shipping.phone },
      {
        onSuccess: (data) =>
          updatePendingStatus(data.status, pendingOrder.transactionStatus),
      },
    );
  };

  const handleStartAgain = () => {
    startNewOrder();
    router.push("/toko");
  };

  const paymentErrorMessage =
    error ??
    createOrder.error?.message ??
    createSnap.error?.message ??
    syncStatus.error?.message ??
    confirmPayment.error?.message ??
    deleteOrder.error?.message ??
    null;

  if (pendingOrder) {
    const paid = pendingOrder.status === "Lunas";
    const expired = pendingOrder.status === "Kedaluwarsa";
    const displayPaymentMethod =
      pendingOrder.paymentMethod === midtransPaymentMethod
        ? "Pembayaran Online"
        : pendingOrder.paymentMethod;

    const copyCode = async () => {
      try {
        await navigator.clipboard.writeText(pendingOrder.code);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        // Clipboard API tidak tersedia.
      }
    };

    const canDelete =
      pendingOrder.status === "Menunggu Bayar" ||
      pendingOrder.status === "Kedaluwarsa";

    const handleDeleteOrder = () => {
      if (!canDelete) {
        return;
      }

      const confirmed = window.confirm(
        `Hapus pesanan ${pendingOrder.code}? Tindakan ini tidak bisa dibatalkan.`,
      );

      if (!confirmed) {
        return;
      }

      deleteOrder.mutate(
        {
          code: pendingOrder.code,
          phone: draft.shipping.phone,
        },
        {
          onSuccess: () => {
            removeHistoryItem(pendingOrder.code);
            setDraft({ pendingOrder: null });
            router.push("/toko/pesanan");
          },
        },
      );
    };

    return (
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="space-y-5">
          <div>
            <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Status Pesanan
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CheckCircle2 className="size-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl font-bold">
                Pesanan Berhasil Dibuat
              </h2>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Pesanan kamu sudah tercatat dan siap diproses.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
            <section className="space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                Kode Pesanan
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 rounded-full border border-border bg-muted/30 py-1.5 pl-4 pr-2">
                  <span className="font-mono text-sm font-bold tracking-wide">
                    {pendingOrder.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => void copyCode()}
                    className="inline-flex items-center gap-1 rounded-full bg-card px-2.5 py-1 text-[10px] font-bold text-primary transition hover:bg-secondary"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3" aria-hidden="true" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="size-3" aria-hidden="true" />
                        Salin
                      </>
                    )}
                  </button>
                </div>
                <OrderStatusBadge status={pendingOrder.status} />
              </div>

              <div className="flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-900">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  <b>Penting:</b> simpan kode{" "}
                  <b className="font-mono">{pendingOrder.code}</b> untuk
                  keperluan melacak status pesanan. Buka halaman{" "}
                  <Link
                    href="/#lacak"
                    className="font-bold underline underline-offset-2"
                  >
                    Lacak Pesanan
                  </Link>{" "}
                  kapan saja.
                </span>
              </div>
            </section>

            <section className="mt-4 space-y-3 border-t border-border pt-4">
              <div className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                Informasi Produk
              </div>
              <div className="flex items-center gap-3">
                <span className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border bg-black/5">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold">
                    {product.name}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {selectedColor} · {draft.moment}
                  </div>
                </div>
              </div>
              <ReviewRow label="Grafir" value={totals.grafir.label} />
            </section>

            <section className="mt-4 space-y-3 border-t border-border pt-4">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden="true" />
                Pengiriman
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <ReviewRow label="Penerima" value={draft.shipping.name} />
                <ReviewRow label="WhatsApp" value={draft.shipping.phone} />
                <ReviewRow label="Alamat" value={address} />
                <ReviewRow label="Patokan" value={draft.shipping.benchmark} />
                <ReviewRow
                  label="Kurir"
                  value={`${totals.courier.name} · ${totals.courier.est}`}
                />
                <ReviewRow
                  label="Catatan kurir"
                  value={draft.shipping.courierNote}
                />
              </div>
            </section>

            <section className="mt-4 space-y-3 border-t border-border pt-4">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                <Wallet className="size-3.5" aria-hidden="true" />
                Pembayaran
              </div>
              <ReviewRow label="Metode" value={displayPaymentMethod} />

              {pendingOrder.transactionStatus ? (
                <div className="flex items-center justify-between rounded-xl border border-border px-3 py-2 text-[11px]">
                  <span className="text-muted-foreground">
                    Status transaksi
                  </span>
                  <span className="font-mono font-semibold text-foreground">
                    {pendingOrder.transactionStatus}
                  </span>
                </div>
              ) : null}

              {paid ? (
                <div className="flex items-center justify-center gap-2 rounded-xl bg-muted/40 px-4 py-3 text-xs font-bold text-foreground">
                  <CheckCircle2 className="size-4 text-primary" />
                  Pembayaran dikonfirmasi. Pesanan masuk antrean desain.
                </div>
              ) : expired ? (
                <div className="flex items-start gap-2 rounded-xl bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  Pembayaran kedaluwarsa. Silakan buat pesanan baru.
                </div>
              ) : null}
            </section>

            <section className="mt-4 space-y-2 border-t border-border pt-4 text-xs">
              <h3 className="font-display text-sm font-bold">
                Rincian Pembayaran
              </h3>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Harga box</span>
                <span className="font-semibold">
                  {rupiah(totals.subtotal)}
                </span>
              </div>
              {totals.speedCost > 0 ? (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Layanan express
                  </span>
                  <span className="font-semibold text-primary">
                    +{rupiah(totals.speedCost)}
                  </span>
                </div>
              ) : null}
              {totals.grafirCost > 0 ? (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Grafir laser</span>
                  <span className="font-semibold text-primary">
                    +{rupiah(totals.grafirCost)}
                  </span>
                </div>
              ) : null}
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Biaya Asuransi Packaging
                </span>
                <span className="font-semibold">
                  +{rupiah(totals.insuranceCost)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Ongkir ({totals.courier.name})
                </span>
                <span className="font-semibold">{rupiah(totals.ongkir)}</span>
              </div>
              <div className="flex items-baseline justify-between border-t border-border pt-2">
                <span className="text-sm font-bold">Total tagihan</span>
                <span className="font-display text-lg font-bold text-primary">
                  {rupiah(pendingOrder.total)}
                </span>
              </div>
            </section>

            {!paid && !expired ? (
              <section className="mt-4 space-y-3 border-t border-border pt-4">
                {midtransEnabled ? (
                  <>
                    <button
                      type="button"
                      onClick={handlePayWithSnap}
                      disabled={createSnap.isPending}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-accent py-3.5 text-sm font-bold text-accent-foreground shadow-soft transition hover:opacity-95 disabled:opacity-60"
                    >
                      {createSnap.isPending ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <CreditCard className="size-4" />
                      )}
                      {createSnap.isPending
                        ? "Menyiapkan pembayaran..."
                        : pendingOrder.transactionStatus
                          ? "Lanjutkan Pembayaran"
                          : "Bayar Sekarang"}
                    </button>

                    <button
                      type="button"
                      onClick={handleSyncStatus}
                      disabled={syncStatus.isPending}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-border py-2.5 text-xs font-semibold transition hover:bg-muted disabled:opacity-60"
                    >
                      <RefreshCw
                        className={cn(
                          "size-3.5",
                          syncStatus.isPending && "animate-spin",
                        )}
                      />
                      {syncStatus.isPending
                        ? "Mengecek status..."
                        : "Cek Status Pembayaran"}
                    </button>

                    <p className="text-center text-[10px] text-muted-foreground">
                      Status dicek otomatis setiap 10 detik selama pembayaran
                      belum selesai.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="rounded-xl bg-muted/40 px-3 py-2 text-[11px] text-muted-foreground">
                      Pembayaran demo belum terhubung ke Midtrans. Gunakan
                      tombol di bawah untuk menandai pesanan sudah dibayar.
                    </p>
                    <button
                      type="button"
                      onClick={handleConfirmPayment}
                      disabled={confirmPayment.isPending}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-accent py-3.5 text-sm font-bold text-accent-foreground shadow-soft transition hover:opacity-95 disabled:opacity-60"
                    >
                      {confirmPayment.isPending ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <CheckCircle2 className="size-4" />
                      )}
                      {confirmPayment.isPending
                        ? "Memverifikasi..."
                        : "Saya Sudah Membayar (Demo)"}
                    </button>
                  </>
                )}

                {paymentErrorMessage ? (
                  <p className="text-center text-[10px] font-semibold text-destructive">
                    {paymentErrorMessage}
                  </p>
                ) : null}
              </section>
            ) : paymentErrorMessage ? (
              <p className="mt-3 text-center text-[10px] font-semibold text-destructive">
                {paymentErrorMessage}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenHistory}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-semibold transition hover:bg-muted"
              >
                <ShoppingBag className="size-3.5" aria-hidden="true" />
                Lihat Pesanan Saya
              </button>
              {canDelete ? (
                <button
                  type="button"
                  onClick={handleDeleteOrder}
                  disabled={deleteOrder.isPending}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-semibold text-destructive transition hover:bg-destructive/10 disabled:opacity-60"
                >
                  {deleteOrder.isPending ? (
                    <Loader2
                      className="size-3.5 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  )}
                  Hapus Pesanan
                </button>
              ) : null}
            </div>
            <button
              type="button"
              onClick={handleStartAgain}
              className="inline-flex items-center gap-2 rounded-full bg-wood px-5 py-2 text-xs font-bold text-primary-foreground transition hover:opacity-95"
            >
              Pesan Kado Lagi
            </button>
          </div>
        </div>
        {previewAside}
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
      <div className="space-y-5">
      <div>
        <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          Langkah 3 dari 3
        </div>
        <h2 className="font-display text-2xl font-bold">Konfirmasi Pesanan</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Periksa kembali detail kado. Setelah pesanan dibuat, kamu bisa
          melanjutkan pembayaran.
        </p>
      </div>

      <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
        <section className="space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
            Informasi Produk
          </div>
          <div className="flex items-center gap-3">
            <span className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border bg-black/5">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : null}
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold">{product.name}</div>
              <div className="text-[11px] text-muted-foreground">
                {selectedColor} · {draft.moment}
              </div>
            </div>
          </div>
          <ReviewRow label="Grafir" value={totals.grafir.label} />
        </section>

        <section className="mt-4 space-y-3 border-t border-border pt-4">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
            <MapPin className="size-3.5" aria-hidden="true" />
            Pengiriman
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <ReviewRow label="Penerima" value={draft.shipping.name} />
            <ReviewRow label="WhatsApp" value={draft.shipping.phone} />
            <ReviewRow label="Alamat" value={address} />
            <ReviewRow label="Patokan" value={draft.shipping.benchmark} />
            <ReviewRow
              label="Kurir"
              value={`${totals.courier.name} · ${totals.courier.est}`}
            />
            <ReviewRow
              label="Catatan kurir"
              value={draft.shipping.courierNote}
            />
          </div>
        </section>

        <section className="mt-4 space-y-3 border-t border-border pt-4">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
            <Wallet className="size-3.5" aria-hidden="true" />
            Pembayaran
          </div>
          <ReviewRow label="Metode" value={paymentLabel} />
          <p className="text-[10px] text-muted-foreground">
            Pembayaran dibuka setelah pesanan dibuat.
          </p>
        </section>

        <section className="mt-4 space-y-2 border-t border-border pt-4 text-xs">
          <h3 className="font-display text-sm font-bold">
            Ringkasan Pesanan
          </h3>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Harga box</span>
            <span className="font-semibold">{rupiah(totals.subtotal)}</span>
          </div>
          {totals.speedCost > 0 ? (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Layanan express</span>
              <span className="font-semibold text-primary">
                +{rupiah(totals.speedCost)}
              </span>
            </div>
          ) : null}
          {totals.grafirCost > 0 ? (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Grafir laser</span>
              <span className="font-semibold text-primary">
                +{rupiah(totals.grafirCost)}
              </span>
            </div>
          ) : null}
          <div className="flex justify-between">
            <span className="text-muted-foreground">
              Biaya Asuransi Packaging
            </span>
            <span className="font-semibold">
              +{rupiah(totals.insuranceCost)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">
              Ongkir ({totals.courier.name})
            </span>
            <span className="font-semibold">{rupiah(totals.ongkir)}</span>
          </div>
          <div className="flex items-baseline justify-between border-t border-border pt-2">
            <span className="text-sm font-bold">Total tagihan</span>
            <span className="font-display text-lg font-bold text-primary">
              {rupiah(totals.total)}
            </span>
          </div>
        </section>
      </div>

      {paymentErrorMessage ? (
        <div className="flex items-start gap-2 rounded-xl bg-destructive/10 p-3 text-xs font-semibold text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{paymentErrorMessage}</span>
        </div>
      ) : null}

      <div className="flex items-center justify-between border-t border-border pt-5">
        <button
          type="button"
          onClick={onBack}
          disabled={createOrder.isPending}
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-semibold transition hover:bg-muted disabled:opacity-60"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Sebelumnya
        </button>
        <button
          type="button"
          onClick={handleCreateOrder}
          disabled={createOrder.isPending}
          className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95 disabled:opacity-60"
        >
          {createOrder.isPending ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <ShoppingBag className="size-3.5" />
          )}
          {createOrder.isPending ? "Menyimpan pesanan..." : "Buat Pesanan"}
        </button>
      </div>

      <p className="text-center text-[10px] text-muted-foreground">
        Setelah pesanan dibuat, tombol <b>Bayar Sekarang</b> akan muncul untuk
        melanjutkan pembayaran.
      </p>
      </div>
      {previewAside}
    </div>
  );
}
