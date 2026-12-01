import { Search } from "lucide-react";

export function TrackOrderSection({
  trackCode,
  setTrackCode,
  handleTrackSubmit,
  exampleOrderId,
}: {
  trackCode: string;
  setTrackCode: React.Dispatch<React.SetStateAction<string>>;
  handleTrackSubmit: React.FormEventHandler<HTMLFormElement>;
  exampleOrderId: string;
}) {
  return (
    <section id="lacak" className="mx-auto max-w-3xl px-6 py-12 md:py-16 text-center space-y-5">
      <span className="text-xs font-bold uppercase tracking-wider text-primary">
        Layanan Pelanggan
      </span>
      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
        Lacak Status Pesanan Kamu
      </h2>
      <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
        Masukkan kode pesanan Anda (contoh: <b>{exampleOrderId}</b>) untuk melihat proses pengerjaan
        dan nomor resi pengiriman kurir.
      </p>

      <form
        onSubmit={handleTrackSubmit}
        className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto pt-2"
      >
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-3.5 size-4 text-muted-foreground" />
          <input
            type="text"
            value={trackCode}
            onChange={(e) => setTrackCode(e.target.value)}
            placeholder={`Masukkan Kode Pesanan (cth: ${exampleOrderId})`}
            className="input pl-10 text-xs font-mono font-bold py-2.5"
          />
        </div>
        <button
          type="submit"
          className="w-full sm:w-auto rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft hover:opacity-95 whitespace-nowrap transition"
        >
          Lacak Pesanan →
        </button>
      </form>
    </section>
  );
}
