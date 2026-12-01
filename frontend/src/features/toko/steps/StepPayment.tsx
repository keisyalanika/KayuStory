import { Check, CreditCard, QrCode, Clock } from "lucide-react";
import { rupiah } from "@/shared/ksg";
import type { TokoReadyState } from "../useTokoState";

export function StepPayment({ toko }: { toko: TokoReadyState }) {
  const { config, paymentMethod, setPaymentMethod, grandTotal, handleConfirmPayment } = toko;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold">Pembayaran Pesanan</h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Pilih metode pembayaran aman. Verifikasi otomatis tanpa perlu kirim struk.
        </p>
      </div>

      {/* Method Selector */}
      <div className="grid gap-3 sm:grid-cols-3">
        {config.paymentMethods.map((method) => {
          const Icon = method.includes("QRIS") ? QrCode : CreditCard;
          return (
            <button
              key={method}
              type="button"
              onClick={() => setPaymentMethod(method)}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 p-4 text-center transition ${
                paymentMethod === method
                  ? "border-primary bg-primary/5 shadow-xs"
                  : "border-border hover:bg-secondary bg-card"
              }`}
            >
              <Icon className="size-6 text-primary mb-1.5" />
              <span className="text-xs font-bold">{method}</span>
            </button>
          );
        })}
      </div>

      {/* QR Code / VA Number Display */}
      {paymentMethod.includes("QRIS") ? (
        <div className="rounded-2xl border border-border bg-muted/20 p-6 text-center">
          <div className="mx-auto size-44 rounded-2xl bg-white p-3 shadow-md ring-1 ring-border flex items-center justify-center">
            <div className="grid size-36 grid-cols-8 gap-0.5">
              {Array.from({ length: 64 }).map((_, i) => (
                <span
                  key={i}
                  className={`rounded-xs ${
                    (i * 13 + 7) % 3 === 0 || (i >= 0 && i < 3) || (i >= 5 && i < 8)
                      ? "bg-black"
                      : "bg-transparent"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display text-2xl font-bold text-primary">{rupiah(grandTotal)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Pindai kode QRIS menggunakan GoPay, OVO, ShopeePay, BCA Mobile, atau Livin Mandiri
            </p>
            <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
              <Clock className="size-3.5" /> Batas waktu pembayaran: 14:52
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-muted/20 p-6 text-center space-y-2">
          <div className="text-xs uppercase font-bold text-muted-foreground">
            Nomor Virtual Account {paymentMethod}:
          </div>
          <div className="font-mono text-2xl font-bold tracking-widest text-primary">
            8809 1142 9901 2831
          </div>
          <div className="text-xs text-muted-foreground">
            Total tagihan: <b>{rupiah(grandTotal)}</b>
          </div>
        </div>
      )}

      {/* Realistic Payment Confirmation Button */}
      <div className="pt-2">
        <button
          onClick={() => handleConfirmPayment()}
          className="w-full rounded-2xl bg-accent p-4 text-center text-sm font-bold text-accent-foreground shadow-soft hover:opacity-95 transition flex items-center justify-center gap-2"
        >
          <Check className="size-5" />
          <span>Saya Sudah Membayar (Verifikasi Otomatis)</span>
        </button>
      </div>
    </div>
  );
}
