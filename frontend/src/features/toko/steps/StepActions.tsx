import { ArrowRight, ArrowLeft } from "lucide-react";
import type { TokoReadyState } from "../useTokoState";

export function StepActions({ toko }: { toko: TokoReadyState }) {
  const { setActiveTab, wizardStep, setWizardStep, handleSubmitOrder } = toko;

  return (
    <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
      {wizardStep > 0 ? (
        <button
          onClick={() => setWizardStep(wizardStep - 1)}
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-semibold hover:bg-muted"
        >
          <ArrowLeft className="size-3.5" /> Sebelumnya
        </button>
      ) : (
        <div />
      )}

      {wizardStep < 2 ? (
        <button
          onClick={() => setWizardStep(wizardStep + 1)}
          className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft"
        >
          Lanjut <ArrowRight className="size-3.5" />
        </button>
      ) : wizardStep === 2 ? (
        <button
          onClick={handleSubmitOrder}
          className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft"
        >
          Buat Pesanan & Bayar <ArrowRight className="size-3.5" />
        </button>
      ) : (
        <button
          onClick={() => setActiveTab("pesanan-saya")}
          className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft"
        >
          Buka Pesanan Saya & Lacak <ArrowRight className="size-3.5" />
        </button>
      )}
    </div>
  );
}
