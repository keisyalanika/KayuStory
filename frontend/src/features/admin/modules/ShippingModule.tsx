import { statusTones } from "../statusTones";
import type { AdminState } from "../useAdminState";

export function ShippingModule({ admin }: { admin: AdminState }) {
  const { orders, setSelectedOrderId } = admin;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-base font-bold">Pengiriman & Resi Ekspedisi</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Input nomor resi kurir (JNE / J&T / SiCepat) untuk paket yang telah diserahkan ke kurir.
        </p>
      </div>

      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft space-y-4">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-muted text-[11px] uppercase text-muted-foreground font-semibold">
              <tr>
                <th className="p-3">Kode</th>
                <th className="p-3">Penerima & Alamat</th>
                <th className="p-3">Kurir</th>
                <th className="p-3">Status</th>
                <th className="p-3">Nomor Resi</th>
                <th className="p-3 text-right">Kelola Resi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders
                .filter((o) => ["Packing", "Dikirim", "Diterima"].includes(o.status))
                .map((o) => (
                  <tr key={o.id} className="hover:bg-muted/40 transition">
                    <td className="p-3 font-bold">{o.id}</td>
                    <td className="p-3">
                      <div className="font-semibold">{o.name}</div>
                      <div className="text-[11px] text-muted-foreground truncate max-w-[200px]">
                        {o.address}
                      </div>
                    </td>
                    <td className="p-3 font-semibold">{o.courier}</td>
                    <td className="p-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusTones[o.status]}`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="p-3 font-mono">
                      {o.resi ? (
                        <span className="font-bold text-accent">{o.resi}</span>
                      ) : (
                        <span className="text-rose-600 font-semibold text-[11px]">
                          Perlu Input Resi
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => setSelectedOrderId(o.id)}
                        className="rounded-lg bg-wood px-3 py-1 text-xs font-bold text-primary-foreground shadow-xs"
                      >
                        {o.resi ? "Ubah Resi" : "Input Resi"}
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
