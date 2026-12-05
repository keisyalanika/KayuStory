/* eslint-disable @next/next/no-img-element */
"use client";

import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  ImageIcon,
  Loader2,
  MapPin,
  QrCode,
  RefreshCw,
  ShoppingBag,
  Wallet,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { OrderStatusBadge } from "@/components/shared/order-status-badge";
import { useCheckout } from "@/hooks/use-checkout";
import { useMidtransSnap } from "@/hooks/use-midtrans-snap";
import { useOrderDraft } from "@/hooks/use-order-draft";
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
  const { createOrder, confirmPayment, createSnap, syncStatus } =
    useCheckout();
  const {
    enabled: midtransEnabled,
    isProduction,
    openSnap,
  } = useMidtransSnap();
  const [error, setError] = useState<string | null>(null);

  const totals = calculateTotals(product, {
    productionSpeed: draft.productionSpeed,
    grafirOption: draft.grafirOption,
    includeCard: draft.includeCard,
    courierId: draft.courierId,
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
  const previewPhoto = draft.photos[0] || product.imageUrl;
  const paymentLabel = midtransEnabled ? midtransPaymentMethod : "QRIS (Demo)";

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
      customText: draft.customText,
      productionSpeed: draft.productionSpeed,
      grafirOption: draft.grafirOption,
      includeCard: draft.includeCard,
      cardMessage: draft.cardMessage,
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
          },
          step: 2,
        });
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
    null;

  if (pendingOrder) {
    const paid = pendingOrder.status === "Lunas";
    const expired = pendingOrder.status === "Kedaluwarsa";

    return (
      <div className="space-y-6">
        <div className="space-y-2 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 text-center">
          <CheckCircle2 className="mx-auto size-8 text-emerald-600" />
          <h2 className="font-display text-xl font-bold text-emerald-950">
            Pesanan Berhasil Dibuat
          </h2>
          <p className="text-xs text-emerald-900/80">
            Simpan kode pesanan ini untuk melacak status kado kamu.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 font-mono text-sm font-bold text-emerald-900 shadow-xs">
            {pendingOrder.code}
          </div>
          <div className="flex justify-center">
            <OrderStatusBadge status={pendingOrder.status} />
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Total tagihan</span>
            <span className="font-display text-xl font-bold text-primary">
              {rupiah(pendingOrder.total)}
            </span>
          </div>

          {midtransEnabled ? (
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-border bg-muted/20 p-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Wallet className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-sm font-bold">Midtrans Snap</div>
                    <div className="text-[11px] text-muted-foreground">
                      QRIS, Virtual Account, GoPay, ShopeePay
                    </div>
                  </div>
                </div>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                    isProduction
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800",
                  )}
                >
                  {isProduction ? "Production" : "Sandbox"}
                </span>
              </div>

              {paid ? (
                <div className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="size-4" />
                  Pembayaran dikonfirmasi via Midtrans. Pesanan masuk antrean
                  desain.
                </div>
              ) : expired ? (
                <div className="flex items-start gap-2 rounded-xl bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  Pembayaran kedaluwarsa. Silakan buat pesanan baru.
                </div>
              ) : (
                <>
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
              )}
            </div>
          ) : (
            <>
              <div className="mt-4 rounded-2xl border border-border bg-muted/20 p-5 text-center">
                <QrCode className="mx-auto size-20 text-foreground" />
                <p className="mt-2 text-xs font-semibold">
                  Mode demo pembayaran QRIS. Midtrans belum dikonfigurasi.
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Isi <code className="font-mono">MIDTRANS_SERVER_KEY</code> dan{" "}
                  <code className="font-mono">
                    NEXT_PUBLIC_MIDTRANS_CLIENT_KEY
                  </code>{" "}
                  untuk pembayaran otomatis.
                </p>
              </div>

              {paid ? (
                <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="size-4" />
                  Pembayaran demo dikonfirmasi. Pesanan masuk antrean desain.
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmPayment}
                  disabled={confirmPayment.isPending}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-accent py-3.5 text-sm font-bold text-accent-foreground shadow-soft transition hover:opacity-95 disabled:opacity-60"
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
              )}
            </>
          )}

          {paymentErrorMessage ? (
            <p className="mt-3 text-center text-[10px] font-semibold text-destructive">
              {paymentErrorMessage}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-semibold transition hover:bg-muted"
          >
            <ShoppingBag className="size-3.5" aria-hidden="true" />
            Lihat Pesanan Saya
          </button>
          <button
            type="button"
            onClick={handleStartAgain}
            className="inline-flex items-center gap-2 rounded-full bg-wood px-5 py-2 text-xs font-bold text-primary-foreground transition hover:opacity-95"
          >
            Pesan Kado Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          Langkah 3 dari 3
        </div>
        <h2 className="font-display text-2xl font-bold">Konfirmasi Pesanan</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Periksa kembali detail kado. Setelah pesanan dibuat, kamu bisa
          melanjutkan pembayaran via Midtrans.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2.5 rounded-2xl border border-border bg-card p-4">
          <div className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
            Produk
          </div>
          <div className="flex items-center gap-3">
            <span className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border bg-black/5">
              {previewPhoto ? (
                <img
                  src={previewPhoto}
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
          <ReviewRow
            label="Grafir"
            value={
              totals.premium
                ? totals.grafir.label
                : "Tanpa Grafir (Lite)"
            }
          />
          {totals.grafirCost > 0 ? (
            <ReviewRow
              label="Teks Ukiran"
              value={draft.customText || "-"}
            />
          ) : null}
        </div>

        <div className="space-y-2.5 rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
            <ImageIcon className="size-3.5" aria-hidden="true" />
            Foto & Kartu
          </div>
          <ReviewRow
            label="Foto dipilih"
            value={`${draft.photos.length} dari 16`}
          />
          <ReviewRow
            label="Kartu ucapan"
            value={
              draft.includeCard
                ? draft.cardMessage || "Ya, tanpa pesan"
                : "Tidak"
            }
          />
        </div>

        <div className="space-y-2.5 rounded-2xl border border-border bg-card p-4 sm:col-span-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
            <MapPin className="size-3.5" aria-hidden="true" />
            Pengiriman
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <ReviewRow label="Penerima" value={draft.shipping.name} />
            <ReviewRow label="WhatsApp" value={draft.shipping.phone} />
            <ReviewRow label="Alamat" value={address} />
            <ReviewRow
              label="Patokan"
              value={draft.shipping.benchmark}
            />
            <ReviewRow
              label="Kurir"
              value={`${totals.courier.name} · ${totals.courier.est}`}
            />
            <ReviewRow
              label="Catatan kurir"
              value={draft.shipping.courierNote}
            />
          </div>
        </div>
      </div>

      <div className="space-y-2 rounded-2xl border border-border bg-muted/20 p-4 text-xs">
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
        {totals.cardCost > 0 ? (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Kartu wax</span>
            <span className="font-semibold">+{rupiah(totals.cardCost)}</span>
          </div>
        ) : null}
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
        <div className="flex items-center justify-between border-t border-border/60 pt-2 text-[11px]">
          <span className="text-muted-foreground">Pembayaran</span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
            <Wallet className="size-3.5 text-primary" aria-hidden="true" />
            {paymentLabel}
          </span>
        </div>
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
        membuka Midtrans Snap.
      </p>
    </div>
  );
}
