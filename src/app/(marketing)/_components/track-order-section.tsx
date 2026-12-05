import { TrackOrderForm } from "@/app/(marketing)/_components/track-order-form";

export function TrackOrderSection({
  defaultOrderId,
}: {
  defaultOrderId: string;
}) {
  return (
    <section
      id="lacak"
      className="mx-auto max-w-3xl space-y-5 px-6 py-12 text-center md:py-16"
    >
      <span className="text-xs font-bold uppercase tracking-wider text-primary">
        Layanan Pelanggan
      </span>
      <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
        Lacak Status Pesanan Kamu
      </h2>
      <p className="mx-auto max-w-md text-xs text-muted-foreground sm:text-sm">
        Masukkan kode pesanan Anda (contoh: <b>{defaultOrderId}</b>) untuk
        melihat proses pengerjaan dan nomor resi pengiriman kurir.
      </p>

      <TrackOrderForm defaultOrderId={defaultOrderId} />
    </section>
  );
}
