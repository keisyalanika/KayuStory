import { createFileRoute } from "@tanstack/react-router";

import { MyOrdersView } from "@/features/toko/MyOrdersView";
import { OrderWizard } from "@/features/toko/OrderWizard";
import { ReviewsView } from "@/features/toko/ReviewsView";
import { TokoFooter } from "@/features/toko/TokoFooter";
import { TokoHeader } from "@/features/toko/TokoHeader";
import { TokoModals } from "@/features/toko/TokoModals";
import { TokoToast } from "@/features/toko/TokoToast";
import { useTokoState, type TokoReadyState } from "@/features/toko/useTokoState";

export const Route = createFileRoute("/toko")({
  head: () => ({
    meta: [
      { title: "Pesan Kado Kayu Kustom — Kayu Story Gift" },
      {
        name: "description",
        content:
          "Katalog resmi Kayu Story: Spinning Box Premium & Spinning Box Lite. Ukir foto dan teks kenangan dengan lampu LED hangat.",
      },
    ],
  }),
  component: TokoPage,
});

export function TokoPage() {
  const toko = useTokoState();

  if (!toko.ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background font-sans text-foreground">
        <p className="rounded-2xl border border-border bg-card px-6 py-4 text-sm text-muted-foreground shadow-soft">
          {toko.productLoadError
            ? "Gagal memuat katalog produk. Pastikan backend berjalan."
            : "Memuat katalog produk..."}
        </p>
      </div>
    );
  }

  const readyToko = toko as TokoReadyState;

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <TokoToast toko={readyToko} />
      <TokoHeader toko={readyToko} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-6">
        {readyToko.activeTab === "pesan" && <OrderWizard toko={readyToko} />}
        {readyToko.activeTab === "ulasan" && <ReviewsView toko={readyToko} />}
        {readyToko.activeTab === "pesanan-saya" && <MyOrdersView toko={readyToko} />}
      </main>

      <TokoModals toko={readyToko} />
      <TokoFooter />
    </div>
  );
}
