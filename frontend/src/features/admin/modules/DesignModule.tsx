import { statusTones } from "../statusTones";
import type { AdminState } from "../useAdminState";

export function DesignModule({ admin }: { admin: AdminState }) {
  const { orders, showToast, mutateOrder, defaultPhotos } = admin;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-base font-bold">Studio Desain Grafis</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Pesanan lunas yang membutuhkan pembuatan mockup ukiran laser dan persetujuan pelanggan.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {orders
          .filter((o) => ["Lunas", "Desain", "Review Draft", "Revisi Diminta"].includes(o.status))
          .map((o) => (
            <div
              key={o.id}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video bg-black/5">
                  <img
                    src={o.draftUrl || o.photoUrl || (defaultPhotos[0] ?? "")}
                    alt="Foto"
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusTones[o.status]}`}
                  >
                    {o.status}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm">#{o.id}</span>
                    <span className="text-[11px] text-muted-foreground">{o.date}</span>
                  </div>
                  <div className="text-xs font-semibold">
                    {o.name} · {o.product}
                  </div>
                  <div className="text-xs text-primary font-bold">Teks: "{o.customText}"</div>
                  <div className="text-[11px] text-muted-foreground">
                    📁 File Google Drive: {o.driveFolder}
                  </div>

                  {o.revisionNotes && o.revisionNotes.length > 0 && (
                    <div className="rounded-xl bg-rose-50 p-2.5 text-[11px] text-rose-900 border border-rose-200 mt-2">
                      <b>Catatan Revisi Pelanggan:</b> "
                      {o.revisionNotes[o.revisionNotes.length - 1]}"
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 pt-0 space-y-2 border-t border-border/60">
                {o.status === "Lunas" && (
                  <button
                    onClick={() => {
                      mutateOrder(
                        o.id,
                        { status: "Desain" },
                        "Desainer mulai mengerjakan layout mockup ukir kayu.",
                        "Tim Grafis",
                      );
                      showToast(`Mulai mendesain #${o.id}`);
                    }}
                    className="w-full rounded-xl bg-purple-600 py-2 text-xs font-bold text-white hover:bg-purple-700 shadow-xs"
                  >
                    Mulai Buat Draft Desain
                  </button>
                )}

                {o.status === "Desain" && (
                  <button
                    onClick={() => {
                      mutateOrder(
                        o.id,
                        { status: "Review Draft", draftUrl: o.photoUrl },
                        "Draft desain selesai & diunggah ke halaman pelanggan untuk ditinjau.",
                        "Tim Grafis",
                      );
                      showToast(`Draft #${o.id} berhasil diunggah ke pelanggan!`);
                    }}
                    className="w-full rounded-xl bg-wood py-2 text-xs font-bold text-primary-foreground shadow-xs"
                  >
                    Unggah Draft ke Pelanggan →
                  </button>
                )}

                {o.status === "Revisi Diminta" && (
                  <button
                    onClick={() => {
                      mutateOrder(
                        o.id,
                        { status: "Review Draft" },
                        "Revisi desain selesai diperbaiki & dikirim ulang ke pelanggan.",
                        "Tim Grafis",
                      );
                      showToast(`Revisi #${o.id} berhasil diunggah ulang!`);
                    }}
                    className="w-full rounded-xl bg-rose-600 py-2 text-xs font-bold text-white hover:bg-rose-700 shadow-xs"
                  >
                    Kirim Ulang Hasil Revisi →
                  </button>
                )}

                {o.status === "Review Draft" && (
                  <div className="rounded-lg bg-muted p-2 text-center text-[11px] text-muted-foreground">
                    Menunggu persetujuan pelanggan di portal...
                  </div>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
