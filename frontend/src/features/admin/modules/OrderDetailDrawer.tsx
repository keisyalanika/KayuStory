import { Truck } from "lucide-react";
import { rupiah } from "@/shared/ksg";
import { statusTones } from "../statusTones";
import type { AdminState } from "../useAdminState";

export function OrderDetailDrawer({ admin }: { admin: AdminState }) {
  const { setSelectedOrderId, showToast, mutateOrder, defaultPhotos, selectedOrder } = admin;

  return (
    <>
      {/* Order Detail & Resi Modal Drawer */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
          onClick={() => setSelectedOrderId(null)}
        >
          <div
            className="h-full w-full max-w-lg overflow-y-auto bg-card p-6 shadow-soft"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <h3 className="font-display text-xl font-bold">#{selectedOrder.id}</h3>
                <span
                  className={`inline-block mt-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusTones[selectedOrder.status]}`}
                >
                  {selectedOrder.status}
                </span>
              </div>
              <button
                onClick={() => setSelectedOrderId(null)}
                className="flex size-8 items-center justify-center rounded-full hover:bg-muted font-bold"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 space-y-5 text-xs">
              {/* Product Image */}
              <div className="overflow-hidden rounded-2xl border border-border">
                <img
                  src={selectedOrder.draftUrl || selectedOrder.photoUrl || (defaultPhotos[0] ?? "")}
                  alt="Pesanan"
                  className="aspect-video w-full object-cover"
                />
              </div>

              {/* 16 Customer Photos Gallery */}
              <div className="rounded-2xl border border-border p-3.5 space-y-2 bg-muted/20">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase text-muted-foreground">
                    16 Foto Kenangan Pesanan:
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {(selectedOrder.photos || defaultPhotos).length} foto terunggah
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                  {(selectedOrder.photos || defaultPhotos).map((img, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-square rounded-lg overflow-hidden border border-border bg-black group"
                    >
                      <img
                        src={img}
                        alt={`Foto #${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition"
                      />
                      <span className="absolute top-0.5 left-0.5 bg-black/80 size-3.5 flex items-center justify-center rounded text-[7px] text-white font-bold">
                        {idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Info */}
              <div className="rounded-2xl bg-muted/40 p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pelanggan:</span>
                  <span className="font-bold">{selectedOrder.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">WhatsApp:</span>
                  <span className="font-mono">{selectedOrder.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Alamat:</span>
                  <span className="font-medium text-right max-w-[200px]">
                    {selectedOrder.address}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Kado:</span>
                  <span className="font-semibold">{selectedOrder.product}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Teks Ukiran:</span>
                  <span className="font-bold text-primary">"{selectedOrder.customText}"</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Tagihan:</span>
                  <span className="font-bold text-primary">{rupiah(selectedOrder.total)}</span>
                </div>
              </div>

              {/* Form Input Resi */}
              <div className="rounded-2xl border border-border p-4 space-y-3 bg-secondary/30">
                <div className="font-bold text-sm flex items-center gap-1.5">
                  <Truck className="size-4 text-primary" /> Input / Perbarui Nomor Resi Kurir
                </div>

                <div className="flex gap-2">
                  <input
                    defaultValue={selectedOrder.resi || ""}
                    placeholder="Cth: JNE88291038"
                    id="modal-resi-input"
                    className="input py-2 text-xs font-mono font-bold uppercase"
                  />
                  <button
                    onClick={() => {
                      const input = document.getElementById("modal-resi-input") as HTMLInputElement;
                      if (input && input.value.trim()) {
                        mutateOrder(
                          selectedOrder.id,
                          { resi: input.value.trim(), status: "Dikirim" },
                          `Nomor resi ${input.value.trim()} diinput oleh staff. Paket diserahkan ke ${selectedOrder.courier}.`,
                          "Admin & Keuangan",
                        );
                        showToast(`Resi ${input.value.trim()} disimpan! Status: Dikirim`);
                        setSelectedOrderId(null);
                      }
                    }}
                    className="rounded-xl bg-wood px-4 py-2 text-xs font-bold text-primary-foreground shadow-xs"
                  >
                    Simpan Resi
                  </button>
                </div>
              </div>

              {/* Timeline Logs */}
              <div>
                <div className="font-bold mb-3">Riwayat Log Pesanan</div>
                <div className="space-y-0 relative border-l-2 border-border ml-2">
                  {selectedOrder.logs.map((log, i) => (
                    <div key={i} className="relative pl-5 pb-3 last:pb-0">
                      <span className="absolute -left-1.5 top-1 size-2.5 rounded-full bg-primary ring-2 ring-card" />
                      <div className="font-bold text-[11px]">{log.time}</div>
                      <p className="text-muted-foreground mt-0.5">{log.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
