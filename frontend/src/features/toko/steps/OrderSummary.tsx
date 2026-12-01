import { ShieldCheck } from "lucide-react";
import { rupiah } from "@/shared/ksg";
import type { TokoReadyState } from "../useTokoState";

export function OrderSummary({ toko }: { toko: TokoReadyState }) {
  const {
    config,
    selectedProduct,
    selectedColor,
    selectedMoment,
    customText,
    productionSpeed,
    grafirOption,
    includeCard,
    selectedCourier,
    isPremium,
    speedCost,
    grafirCost,
    cardPrice,
    ongkir,
    subtotal,
    grandTotal,
  } = toko;

  const speedOption =
    config.productionSpeeds.find((option) => option.id === productionSpeed) ??
    config.productionSpeeds[0];
  const grafirLabel =
    config.grafirOptions.find((option) => option.id === grafirOption)?.label ?? "";

  return (
    <aside className="space-y-6">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft lg:sticky lg:top-24">
        <h3 className="font-display text-base font-bold">Ringkasan Kado</h3>
        <div className="mt-4 space-y-2.5 text-xs border-t border-border pt-4">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Model:</span>
            <span className="font-semibold">{selectedProduct.name}</span>
          </div>
          {selectedProduct.colors && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Warna:</span>
              <span className="font-semibold">{selectedColor}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Momen:</span>
            <span className="font-semibold">{selectedMoment}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Pengerjaan:</span>
            <span className={`font-semibold ${speedCost > 0 ? "text-primary" : ""}`}>
              {speedOption?.label ?? ""}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Opsi Grafir:</span>
            <span className="font-semibold">{isPremium ? grafirLabel : "Tanpa Grafir (Lite)"}</span>
          </div>
          {isPremium && grafirCost > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Teks Grafir:</span>
              <span className="font-semibold truncate max-w-[130px]">"{customText}"</span>
            </div>
          )}
          <div className="flex justify-between pt-1 border-t border-border/60">
            <span className="text-muted-foreground">Harga Promo Box:</span>
            <span className="font-semibold">{rupiah(subtotal)}</span>
          </div>
          {speedCost > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                {speedOption?.label ?? "Layanan Express"}:
              </span>
              <span className="font-semibold text-primary">+{rupiah(speedCost)}</span>
            </div>
          )}
          {grafirCost > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Grafir Ukir Laser:</span>
              <span className="font-semibold text-primary">+{rupiah(grafirCost)}</span>
            </div>
          )}
          {includeCard && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Kartu Ucapan Wax:</span>
              <span className="font-semibold">+{rupiah(cardPrice)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Ongkir ({selectedCourier.name}):</span>
            <span className="font-semibold">{rupiah(ongkir)}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-3 text-sm font-bold">
            <span>Total Tagihan:</span>
            <span className="font-display text-base text-primary">{rupiah(grandTotal)}</span>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-secondary/50 p-4 space-y-2 text-[11px] text-muted-foreground border border-border/60">
          <div className="font-bold text-foreground flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-primary" /> Jaminan Kualitas Kayu Story:
          </div>
          <div>• 100% Kayu Pinus Solid / HPL Presisi</div>
          <div>• Charger Type-C modern & Lampu LED</div>
          <div>• Free Photo Printing & Cutting</div>
          <div>• Review draft desain sebelum diukir</div>
        </div>
      </div>
    </aside>
  );
}
