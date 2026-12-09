/* eslint-disable @next/next/no-img-element */
"use client";

import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ExternalLink,
  Loader2,
  Package,
  Truck,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { OrderStatusBadge } from "@/components/shared/order-status-badge";
import { StoreStepConfirm } from "@/app/(marketing)/toko/_components/store-step-confirm";
import { useHydrateOrderStores } from "@/hooks/use-hydrate-order-stores";
import { useOrderDraft } from "@/hooks/use-order-draft";
import { useTRPC } from "@/lib/api/trpc";
import { rupiah } from "@/lib/utils";
import type { Product } from "@/types/product";

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 text-xs">
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <span className="min-w-0 break-words text-right font-semibold text-foreground">
        {value || "-"}
      </span>
    </div>
  );
}

export default function OrderDetailPage() {
  const params = useParams<{ code: string }>();
  const router = useRouter();
  const code = decodeURIComponent(params.code ?? "").trim().toUpperCase();
  useHydrateOrderStores();
  const draft = useOrderDraft((state) => state.draft);
  const pendingOrder = draft.pendingOrder;
  const trpc = useTRPC();
  const [hydrated, setHydrated] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    const persist = useOrderDraft.persist;

    return persist ? persist.hasHydrated() : true;
  });

  useEffect(() => {
    const persist = useOrderDraft.persist;

    if (!persist) {
      return;
    }

    return persist.onFinishHydration(() => {
      setHydrated(true);
    });
  }, []);

  const matchingPending = Boolean(pendingOrder && pendingOrder.code === code);
  const historyQuery = useQuery({
    ...trpc.order.history.queryOptions({ codes: [code] }),
    enabled: hydrated && code.length > 0,
    staleTime: 15_000,
    refetchOnWindowFocus: true,
  });
  const publicOrder =
    historyQuery.data?.find((order) => order.id === code) ?? null;

  if (!hydrated) {
    return <LoadingState label="Memuat detail pesanan..." />;
  }

  if (matchingPending && pendingOrder) {
    const product: Product = {
      id: pendingOrder.productId ?? 0,
      name: pendingOrder.productName,
      titleFormatted: pendingOrder.productName,
      badge: "",
      tag: "",
      description: "",
      price: pendingOrder.subtotal ?? pendingOrder.total,
      normalPrice: pendingOrder.subtotal ?? pendingOrder.total,
      imageUrl: pendingOrder.productImageUrl ?? "",
      lineupUrl: null,
      material: "",
      capacity: "",
      charger: "",
      leadTime: "",
      features: [],
      colors: [],
    };

    return (
      <div className="mx-auto w-full max-w-6xl px-6 py-8">
        <Link
          href="/toko/pesanan"
          className="mb-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Kembali ke pesanan saya
        </Link>

        {publicOrder?.previewVideoUrl ? (
          <PreviewVideoCard url={publicOrder.previewVideoUrl} />
        ) : null}

        <StoreStepConfirm
          product={product}
          selectedColor={pendingOrder.variantColor ?? draft.variantColor}
          onBack={() => router.push("/toko")}
          onOpenHistory={() => router.push("/toko/pesanan")}
        />
      </div>
    );
  }

  if (historyQuery.isLoading) {
    return <LoadingState label="Mencari detail pesanan..." />;
  }

  if (!publicOrder) {
    return (
      <div className="mx-auto w-full max-w-2xl px-6 py-16 text-center">
        <Package className="mx-auto size-10 text-muted-foreground/50" />
        <h1 className="mt-3 font-display text-2xl font-bold">
          Pesanan Tidak Ditemukan
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Kode{" "}
          <b className="font-mono text-foreground">{code || "-"}</b> tidak
          ditemukan. Pastikan kode pesanan sudah benar.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href="/#lacak"
            className="inline-flex items-center gap-2 rounded-full bg-wood px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95"
          >
            Lacak Pesanan
          </Link>
          <Link
            href="/toko"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-semibold transition hover:bg-muted"
          >
            Kembali ke Katalog
          </Link>
        </div>
      </div>
    );
  }

  const paymentLabel =
    publicOrder.paymentMethod === "Midtrans Snap"
      ? "Pembayaran Online"
      : publicOrder.paymentMethod || "-";

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-8">
      <Link
        href="/toko/pesanan"
        className="mb-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Kembali ke pesanan saya
      </Link>

      <div className="space-y-5">
        {publicOrder.previewVideoUrl ? (
          <PreviewVideoCard url={publicOrder.previewVideoUrl} />
        ) : null}

        <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Detail Pesanan
              </div>
              <h1 className="mt-1 font-display text-2xl font-bold">
                #{publicOrder.id}
              </h1>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {publicOrder.productName || "Produk Kayu Story"}
              </p>
            </div>
            <OrderStatusBadge status={publicOrder.status} />
          </div>

          <div className="mt-4 space-y-2 border-t border-border pt-4">
            <DetailRow label="Total" value={rupiah(publicOrder.total)} />
            <DetailRow label="Kurir" value={publicOrder.courier} />
            <DetailRow
              label="Resi"
              value={publicOrder.resi || "Belum tersedia"}
            />
            <DetailRow label="Tanggal Pesan" value={publicOrder.orderedAt} />
            <DetailRow label="Pembayaran" value={paymentLabel} />
          </div>
        </div>

        {publicOrder.photoUrl ? (
          <div className="rounded-3xl border border-border bg-card p-4 shadow-soft">
            <div className="mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
              <Package className="size-3.5" aria-hidden="true" />
              Foto Pesanan
            </div>
            <div className="mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-black/5">
              <img
                src={publicOrder.photoUrl}
                alt={`Foto pesanan ${publicOrder.id}`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        ) : null}

        <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
            <Truck className="size-3.5" aria-hidden="true" />
            Riwayat Pesanan
          </div>

          {publicOrder.logs.length === 0 ? (
            <p className="mt-3 text-xs text-muted-foreground">
              Belum ada riwayat pesanan.
            </p>
          ) : (
            <ol className="mt-3 space-y-3">
              {publicOrder.logs.map((log, index) => (
                <li
                  key={`${log.time}-${index}`}
                  className="flex gap-3 text-xs"
                >
                  <span className="w-[74px] shrink-0 text-[10px] font-semibold text-muted-foreground">
                    {log.time}
                  </span>
                  <div className="min-w-0">
                    {log.lane ? (
                      <span className="mb-1 inline-flex rounded-full bg-secondary px-2 py-0.5 text-[9px] font-semibold text-muted-foreground">
                        {log.lane}
                      </span>
                    ) : null}
                    <p className="text-foreground/80">{log.message}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>

        <p className="rounded-2xl border border-dashed border-border bg-muted/20 px-4 py-3 text-center text-[10px] leading-relaxed text-muted-foreground">
          Detail lengkap (alamat, seluruh foto, ukiran, dan pembayaran) hanya
          tersedia di perangkat yang membuat pesanan.
        </p>
      </div>
    </div>
  );
}

function PreviewVideoCard({ url }: { url: string }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
            <Video className="size-4" aria-hidden="true" />
            Video Preview Produk
          </div>
          <p className="mt-0.5 text-[10px] leading-relaxed text-amber-900/80">
            Admin sudah mengunggah video preview. Silakan cek dan berikan revisi
            jika diperlukan.
          </p>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-2 text-[11px] font-bold text-primary-foreground shadow-xs transition hover:opacity-95"
        >
          Buka Video
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function LoadingState({ label }: { label: string }) {
  return (
    <div className="mx-auto flex w-full max-w-2xl items-center justify-center gap-2 px-6 py-16 text-sm text-muted-foreground">
      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      {label}
    </div>
  );
}
