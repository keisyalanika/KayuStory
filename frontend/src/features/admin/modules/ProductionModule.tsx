import { statusTones } from "../statusTones";
import type { AdminState } from "../useAdminState";

export function ProductionModule({ admin }: { admin: AdminState }) {
  const { setActiveModule, orders, setSelectedOrderId, showToast, mutateOrder } = admin;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-base font-bold">Workshop Produksi & Pengemasan</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Pesanan yang telah disetujui desainnya oleh pelanggan, siap dipotong, diukir laser, dan
          dikemas.
        </p>
      </div>

      <div className="space-y-4">
        {orders
          .filter((o) => ["Desain Disetujui", "Produksi", "Packing"].includes(o.status))
          .map((o) => (
            <div
              key={o.id}
              className="rounded-2xl border border-border bg-card p-5 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-base">#{o.id}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusTones[o.status]}`}
                  >
                    {o.status}
                  </span>
                  {o.card && (
                    <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">
                      💌 Ada Kartu Ucapan
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold">
                  {o.name} · {o.product} ({o.moment})
                </div>
                <div className="text-xs text-muted-foreground">
                  Alamat Kirim: {o.address} ({o.courier})
                </div>
                {o.card && o.cardMsg && (
                  <div className="text-[11px] text-primary italic">Ucapan: "{o.cardMsg}"</div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {o.status === "Desain Disetujui" && (
                  <button
                    onClick={() => {
                      mutateOrder(
                        o.id,
                        { status: "Produksi" },
                        "Mulai proses ukir laser kayu pinus di workshop.",
                        "Produksi & Packing",
                      );
                      showToast(`Produksi kayu #${o.id} dimulai`);
                    }}
                    className="rounded-xl bg-wood px-4 py-2 text-xs font-bold text-primary-foreground shadow-xs"
                  >
                    Mulai Ukir Laser Kayu
                  </button>
                )}

                {o.status === "Produksi" && (
                  <button
                    onClick={() => {
                      mutateOrder(
                        o.id,
                        { status: "Packing" },
                        "Produksi selesai. Paket sedang dibungkus bubble wrap & kartu ucapan.",
                        "Produksi & Packing",
                      );
                      showToast(`Lanjut packing #${o.id}`);
                    }}
                    className="rounded-xl bg-orange-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-orange-700"
                  >
                    Produksi Selesai → Packing
                  </button>
                )}

                {o.status === "Packing" && (
                  <button
                    onClick={() => {
                      setSelectedOrderId(o.id);
                      setActiveModule("shipping");
                      showToast(`Paket #${o.id} siap kirim. Silakan masukkan resi kurir.`);
                    }}
                    className="rounded-xl bg-accent px-4 py-2 text-xs font-bold text-accent-foreground shadow-xs"
                  >
                    Siap Kirim & Input Resi →
                  </button>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
