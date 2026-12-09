"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { StoreStepConfirm } from "@/app/(marketing)/toko/_components/store-step-confirm";
import { StoreStepCustomize } from "@/app/(marketing)/toko/_components/store-step-customize";
import { StoreStepShipping } from "@/app/(marketing)/toko/_components/store-step-shipping";
import { StoreStepper } from "@/app/(marketing)/toko/_components/store-stepper";
import { StoreSummary } from "@/app/(marketing)/toko/_components/store-summary";
import { useHydrateOrderStores } from "@/hooks/use-hydrate-order-stores";
import { useOrderDraft } from "@/hooks/use-order-draft";
import { isPremiumProduct } from "@/lib/checkout";
import { cn, rupiah } from "@/lib/utils";
import type { Product } from "@/types/product";

export function StoreOrderClient({ product }: { product: Product }) {
  useHydrateOrderStores();
  const router = useRouter();
  const draft = useOrderDraft((state) => state.draft);
  const setDraft = useOrderDraft((state) => state.setDraft);
  const setStep = useOrderDraft((state) => state.setStep);
  const startProductDraft = useOrderDraft(
    (state) => state.startProductDraft,
  );

  const premium = isPremiumProduct(product);
  const defaultColor = premium
    ? "Pine Wood"
    : product.colors[0]?.name ?? "Brown Oak";
  const pendingForOtherProduct = Boolean(
    draft.pendingOrder?.productId &&
      draft.pendingOrder.productId !== product.id,
  );

  useEffect(() => {
    if (pendingForOtherProduct) {
      return;
    }

    if (draft.productId !== product.id) {
      startProductDraft(product.id, defaultColor);
    }
  }, [
    defaultColor,
    draft.productId,
    pendingForOtherProduct,
    product.id,
    startProductDraft,
  ]);

  useEffect(() => {
    if (draft.pendingOrder) {
      router.replace(`/pesanan/${draft.pendingOrder.code}`);
    }
  }, [draft.pendingOrder, router]);

  if (draft.pendingOrder) {
    return (
      <div className="mx-auto w-full max-w-xl px-6 py-16 text-center text-sm text-muted-foreground">
        Mengalihkan ke detail pesanan...
      </div>
    );
  }

  const selectedColor =
    premium
      ? "Pine Wood"
      : draft.productId === product.id
        ? draft.variantColor || defaultColor
        : defaultColor;
  const effectiveStep =
    draft.pendingOrder && draft.productId === product.id
      ? 2
      : draft.productId === product.id
        ? Math.min(2, draft.step)
        : 0;

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8">
      <div className="mb-5">
        <Link
          href="/toko"
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Kembali ke katalog
        </Link>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {product.colors.length > 0
                ? `${product.colors.length} pilihan warna`
                : "Tanpa varian warna"}{" "}
              · {product.material || "Kayu pilihan"}
            </p>
          </div>
          <div className="font-display text-xl font-bold text-primary">
            {rupiah(product.price)}
          </div>
        </div>
      </div>

      <StoreStepper
        step={effectiveStep}
        onSelect={setStep}
        locked={Boolean(draft.pendingOrder)}
      />

      <div
        className={cn(
          "items-start gap-8",
          effectiveStep === 2 ? "" : "grid lg:grid-cols-[1fr_340px]",
        )}
      >
        <div
          className={cn(
            effectiveStep === 2
              ? ""
              : "rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-7",
          )}
        >
          {effectiveStep === 0 ? (
            <StoreStepCustomize
              onBack={() => router.push("/toko")}
              onNext={() => setStep(1)}
            />
          ) : effectiveStep === 1 ? (
            <StoreStepShipping onBack={() => setStep(0)} />
          ) : (
            <StoreStepConfirm
              product={product}
              selectedColor={selectedColor}
              onBack={() => setStep(1)}
              onOpenHistory={() => router.push("/toko/pesanan")}
            />
          )}
        </div>

        {effectiveStep === 2 ? null : (
          <StoreSummary
            product={product}
            draft={draft}
            selectedColor={selectedColor}
            onChangePhotos={(photos) => setDraft({ photos })}
          />
        )}
      </div>
    </div>
  );
}
