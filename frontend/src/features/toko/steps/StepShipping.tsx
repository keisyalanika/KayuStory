import { MapPin } from "lucide-react";
import { rupiah } from "@/shared/ksg";
import type { TokoReadyState } from "../useTokoState";

export function StepShipping({ toko }: { toko: TokoReadyState }) {
  const {
    config,
    shippingDetails,
    setShippingDetails,
    selectedCourier,
    setSelectedCourier,
    fieldErrors,
  } = toko;

  const errorFor = (key: string) => fieldErrors[key]?.[0];
  const generalErrors = Object.entries(fieldErrors).filter(
    ([key]) => !["name", "phone", "street", "benchmark"].includes(key),
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold">Alamat Pengiriman Lengkap</h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Lengkapi detail alamat dan patokan rumah agar kurir ekspedisi tidak bingung saat mengantar
          kado.
        </p>
      </div>

      {generalErrors.length > 0 && (
        <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          <ul className="list-inside list-disc space-y-1">
            {generalErrors.map(([key, messages]) => (
              <li key={key}>{messages.join(", ")}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">
              Nama Lengkap Penerima Kado *
            </label>
            <input
              value={shippingDetails.name}
              onChange={(e) => setShippingDetails({ ...shippingDetails, name: e.target.value })}
              placeholder="Cth: Keisya Lanika"
              className="input text-sm"
            />
            {errorFor("name") && (
              <span className="mt-1 block text-[10px] font-semibold text-destructive">
                {errorFor("name")}
              </span>
            )}
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">
              Nomor WhatsApp / HP Aktif *
            </label>
            <input
              value={shippingDetails.phone}
              onChange={(e) => setShippingDetails({ ...shippingDetails, phone: e.target.value })}
              placeholder="Cth: 081234567890"
              className="input text-sm"
            />
            {errorFor("phone") ? (
              <span className="mt-1 block text-[10px] font-semibold text-destructive">
                {errorFor("phone")}
              </span>
            ) : (
              <span className="text-[10px] text-muted-foreground mt-0.5 block">
                Kurir akan menghubungi nomor ini saat paket tiba
              </span>
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">
            Alamat Jalan & Nomor Rumah / RT / RW *
          </label>
          <input
            value={shippingDetails.street}
            onChange={(e) => setShippingDetails({ ...shippingDetails, street: e.target.value })}
            placeholder="Cth: Jl. Soekarno Hatta No. 45, RT 03 / RW 07"
            className="input text-sm"
          />
          {errorFor("street") && (
            <span className="mt-1 block text-[10px] font-semibold text-destructive">
              {errorFor("street")}
            </span>
          )}
        </div>

        {/* Patokan Kurir (Biar kurir ga bingung) */}
        <div className="rounded-2xl border-2 border-amber-400/70 bg-amber-500/10 p-4 space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase text-foreground">
            <MapPin className="size-4 text-amber-500" />
            <span>Patokan Lokasi Rumah (PENTING untuk Kurir) *</span>
          </label>
          <input
            value={shippingDetails.benchmark}
            onChange={(e) => setShippingDetails({ ...shippingDetails, benchmark: e.target.value })}
            placeholder="Cth: Pagar hitam kayu, seberang Indomaret Lowokwaru, samping gerai fotokopi"
            className="input text-sm bg-card"
          />
          <p className="text-[11px] text-muted-foreground">
            Tuliskan warna pagar, seberang toko, masjid, pos satpam, atau ciri khas sekitar agar
            kurir langsung sampai tanpa tersasar.
          </p>
        </div>

        {/* Provinsi, Kota, Kecamatan, Kelurahan, Kode Pos */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">
              Provinsi *
            </label>
            <input
              value={shippingDetails.province}
              onChange={(e) => setShippingDetails({ ...shippingDetails, province: e.target.value })}
              placeholder="Cth: Jawa Timur"
              className="input text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">
              Kota / Kabupaten *
            </label>
            <input
              value={shippingDetails.city}
              onChange={(e) => setShippingDetails({ ...shippingDetails, city: e.target.value })}
              placeholder={`Cth: Kota ${config.studio.city}`}
              className="input text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">
              Kecamatan *
            </label>
            <input
              value={shippingDetails.district}
              onChange={(e) => setShippingDetails({ ...shippingDetails, district: e.target.value })}
              placeholder="Cth: Lowokwaru"
              className="input text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">
              Kelurahan / Desa *
            </label>
            <input
              value={shippingDetails.subdistrict}
              onChange={(e) =>
                setShippingDetails({
                  ...shippingDetails,
                  subdistrict: e.target.value,
                })
              }
              placeholder="Cth: Jatimulyo"
              className="input text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">
              Kode Pos (5 Digit) *
            </label>
            <input
              value={shippingDetails.postalCode}
              maxLength={5}
              onChange={(e) =>
                setShippingDetails({ ...shippingDetails, postalCode: e.target.value })
              }
              placeholder="Cth: 65141"
              className="input text-xs font-mono font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-muted-foreground mb-1">
              Catatan untuk Kurir (Opsional)
            </label>
            <input
              value={shippingDetails.courierNote}
              onChange={(e) =>
                setShippingDetails({
                  ...shippingDetails,
                  courierNote: e.target.value,
                })
              }
              placeholder="Cth: Titip di pos satpam bila rumah sepi"
              className="input text-xs"
            />
          </div>
        </div>

        {/* Courier Selection */}
        <div className="pt-2">
          <label className="block text-xs font-bold uppercase text-muted-foreground mb-2">
            Pilihan Ekspedisi
          </label>
          <div className="grid gap-3 sm:grid-cols-3">
            {config.couriers.map((c) => (
              <div
                key={c.id}
                onClick={() => setSelectedCourier(c)}
                className={`cursor-pointer rounded-2xl border-2 p-3.5 transition ${
                  selectedCourier.id === c.id
                    ? "border-primary bg-primary/5 shadow-xs ring-1 ring-primary/30"
                    : "border-border hover:bg-secondary bg-card"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs">{c.name}</span>
                  <span className="font-bold text-primary text-xs">{rupiah(c.price)}</span>
                </div>
                <div className="text-[11px] text-muted-foreground mt-1">
                  Estimasi Sampai: {c.est}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
