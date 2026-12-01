import type { TokoReadyState } from "./useTokoState";
import { OrderSummary } from "./steps/OrderSummary";
import { StepActions } from "./steps/StepActions";
import { StepCustomize } from "./steps/StepCustomize";
import { StepPayment } from "./steps/StepPayment";
import { StepProducts } from "./steps/StepProducts";
import { StepShipping } from "./steps/StepShipping";

export function OrderWizard({ toko }: { toko: TokoReadyState }) {
  const { wizardStep, setWizardStep } = toko;

  return (
    <div>
      {/* Step Wizard Bar */}
      <div className="mb-5 max-w-3xl mx-auto">
        <div className="grid grid-cols-4 gap-2">
          {["1. Pilih Produk", "2. Kustomisasi & Foto", "3. Pengiriman", "4. Pembayaran"].map(
            (s, idx) => (
              <div
                key={s}
                onClick={() => setWizardStep(idx)}
                className={`cursor-pointer rounded-2xl border p-2.5 text-center transition ${
                  wizardStep === idx
                    ? "border-primary bg-primary/10 shadow-xs"
                    : idx < wizardStep
                      ? "border-border bg-card hover:bg-secondary text-foreground"
                      : "border-transparent bg-muted/40 text-muted-foreground"
                }`}
              >
                <div
                  className={`mx-auto flex size-6 items-center justify-center rounded-full text-xs font-bold mb-1 ${
                    idx < wizardStep
                      ? "bg-accent text-accent-foreground"
                      : idx === wizardStep
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {idx < wizardStep ? "✓" : idx + 1}
                </div>
                <span className="text-xs font-semibold block truncate">{s}</span>
              </div>
            ),
          )}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-soft">
          {wizardStep === 0 && <StepProducts toko={toko} />}
          {wizardStep === 1 && <StepCustomize toko={toko} />}
          {wizardStep === 2 && <StepShipping toko={toko} />}
          {wizardStep === 3 && <StepPayment toko={toko} />}
          <StepActions toko={toko} />
        </div>

        <OrderSummary toko={toko} />
      </div>
    </div>
  );
}
