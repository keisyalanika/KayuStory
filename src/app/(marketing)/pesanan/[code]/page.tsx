"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { StoreStepConfirm } from "@/app/(marketing)/toko/_components/store-step-confirm";
import { useHydrateOrderStores } from "@/hooks/use-hydrate-order-stores";
import { useOrderDraft } from "@/hooks/use-order-draft";
import type { Product } from "@/types/product";

export default function OrderDetailPage() {
  const params = useParams<{ code: string }>();
  const router = useRouter();
  const code = decodeURIComponent(params.code ?? "");
  useHydrateOrderStores();
  const draft = useOrderDraft((state) => state.draft);
  const pendingOrder = draft.pendingOrder;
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

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-2xl px-6 py-16 text-center text-sm text-muted-foreground">
        Memuat detail pesanan...
      </div>
    );
  }

  if (!pendingOrder || pendingOrder.code !== code) {
    return (
      <div className="mx-auto w-full max-w-2xl px-6 py-16 text-center">
        <h1 className="font-display text-2xl font-bold">Detail Pesanan</h1>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Detail lengkap untuk kode{" "}
          <b className="font-mono text-foreground">{code}</b> hanya tersedia di
          perangkat yang membuat pesanan. Kamu tetap bisa melihat status
          terbaru lewat halaman Pesanan Saya.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href="/toko/pesanan"
            className="inline-flex items-center gap-2 rounded-full bg-wood px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95"
          >
            Lihat Pesanan Saya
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
        href="/toko"
        className="mb-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Kembali ke katalog
      </Link>

      <StoreStepConfirm
        product={product}
        selectedColor={pendingOrder.variantColor ?? draft.variantColor}
        onBack={() => router.push("/toko")}
        onOpenHistory={() => router.push("/toko/pesanan")}
      />
    </div>
  );
}
