import {
  CreditCard,
  Star,
  MapPin,
  ChevronDown,
  ChevronUp,
  Eye,
  FileText,
  CheckCheck,
  Calendar,
} from "lucide-react";
import { rupiah } from "@/shared/ksg";
import type { KSGOrder } from "@/shared/ksg";
import type { TokoReadyState } from "./useTokoState";

export function OrderCard({ toko, order }: { toko: TokoReadyState; order: KSGOrder }) {
  const o = order;
  const {
    config,
    customText,
    productionSpeed,
    grafirOption,
    cardMsg,
    paymentMethod,
    expandedLogs,
    setProofOrder,
    setPayOrder,
    setZoomPhotoUrl,
    setShowReviewModal,
    setReviewOrderId,
    setReviewProduct,
    grafirCost,
    ongkir,
    handleMarkReceived,
    toggleOrderLog,
  } = toko;

  const isDelivered = o.status === "Diterima";
  const isShipped = o.status === "Dikirim";
  const isProofing = o.status === "Review Draft" || o.status === "Revisi Diminta";
  const isPendingPay = o.status === "Menunggu Bayar";
  const isLogsOpen = expandedLogs[o.id] || false;

  // 6 Steps BPMN Progress Pipeline
  const pipelineSteps = [
    {
      num: 1,
      label: "Bayar",
      done: o.status !== "Menunggu Bayar" && o.status !== "Kedaluwarsa",
    },
    {
      num: 2,
      label: "Draft Desain",
      done: [
        "Review Draft",
        "Revisi Diminta",
        "Desain Disetujui",
        "Produksi",
        "Packing",
        "Dikirim",
        "Diterima",
      ].includes(o.status),
    },
    {
      num: 3,
      label: "Desain Disetujui",
      done: ["Desain Disetujui", "Produksi", "Packing", "Dikirim", "Diterima"].includes(o.status),
    },
    {
      num: 4,
      label: "Workshop Produksi",
      done: ["Produksi", "Packing", "Dikirim", "Diterima"].includes(o.status),
    },
    {
      num: 5,
      label: "Dikirim Kurir",
      done: ["Dikirim", "Diterima"].includes(o.status),
    },
    { num: 6, label: "Diterima", done: o.status === "Diterima" },
  ];

  // Status badge style
  const statusColors: Record<string, string> = {
    "Menunggu Bayar":
      "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-200",
    Lunas: "bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-950 dark:text-blue-200",
    Desain:
      "bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-950 dark:text-purple-200",
    "Review Draft":
      "bg-indigo-100 text-indigo-900 border-indigo-300 ring-2 ring-indigo-400/30 animate-pulse dark:bg-indigo-950 dark:text-indigo-200",
    "Revisi Diminta":
      "bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950 dark:text-rose-200",
    "Desain Disetujui":
      "bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-200",
    Produksi: "bg-amber-100 text-amber-950 border-amber-400 dark:bg-amber-950 dark:text-amber-200",
    Packing:
      "bg-orange-100 text-orange-950 border-orange-300 dark:bg-orange-950 dark:text-orange-200",
    Dikirim: "bg-cyan-100 text-cyan-900 border-cyan-300 dark:bg-cyan-950 dark:text-cyan-200",
    Diterima: "bg-emerald-600 text-white border-emerald-700 shadow-xs",
  };

  return (
    <div
      key={o.id}
      className="rounded-3xl border border-border bg-card shadow-soft overflow-hidden transition hover:border-primary/40"
    >
      {/* CARD TOP BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/20 px-6 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-base font-bold text-foreground">#{o.id}</span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Calendar className="size-3.5" /> {o.date}
          </span>
          <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-primary">
            {o.moment}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`rounded-full border px-3 py-1 text-xs font-bold ${
              statusColors[o.status] || "bg-secondary text-primary"
            }`}
          >
            {o.status}
          </span>
          <span className="font-display text-base font-bold text-primary">{rupiah(o.total)}</span>
        </div>
      </div>

      {/* 6-STEP VISUAL PROGRESS TRACKER */}
      <div className="border-b border-border bg-secondary/10 px-6 py-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Progress Tahapan Pesanan:
          </span>
          <span className="text-[11px] font-semibold text-primary">
            Status Terkini: <b>{o.status}</b>
          </span>
        </div>

        <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
          {pipelineSteps.map((s) => (
            <div key={s.num} className="text-center space-y-1">
              <div className={`h-2 rounded-full transition ${s.done ? "bg-accent" : "bg-muted"}`} />
              <div className="hidden sm:block text-[10px] font-semibold text-muted-foreground truncate">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CARD BODY: DETAIL APA SAJA YANG DIPESAN */}
      <div className="p-6 space-y-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          {/* Left: Product Info & Laser Text */}
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="relative size-24 shrink-0 rounded-2xl overflow-hidden border border-border bg-black/5">
                <img
                  src={o.photoUrl || "/spinning-box-pine-premium.jpg"}
                  alt={o.product}
                  className="h-full w-full object-cover"
                />
                {o.variantColor && (
                  <span className="absolute bottom-1 left-1 right-1 rounded bg-black/75 px-1 py-0.2 text-[8px] font-bold text-white text-center truncate">
                    {o.variantColor}
                  </span>
                )}
              </div>

              <div className="space-y-1 flex-1">
                <h3 className="font-display text-base font-bold text-foreground">{o.product}</h3>
                {o.variantColor && (
                  <div className="text-xs text-muted-foreground">
                    Varian Warna: <b>{o.variantColor}</b>
                  </div>
                )}
                <div className="text-xs text-muted-foreground">
                  Metode Bayar: <b>{o.paymentMethod || ""}</b>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      o.productionSpeedCost && o.productionSpeedCost > 0
                        ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {o.productionSpeed || config.productionSpeeds[0]?.label || ""}
                  </span>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">
                    {o.grafirOption || (o.customText ? "Tambah Grafir" : "Tanpa Grafir")}
                  </span>
                </div>
                <div className="text-xs font-bold text-primary pt-0.5">
                  Rincian: {rupiah(o.price)}
                  {o.productionSpeedCost ? ` + Express ${rupiah(o.productionSpeedCost)}` : ""}
                  {o.grafirCost ? ` + Grafir ${rupiah(o.grafirCost)}` : ""}
                  {o.card ? " + Kartu Rp10.000" : ""}
                  {` + Ongkir ${rupiah(o.ongkir)}`}
                </div>
              </div>
            </div>

            {/* Teks Grafir Tutup Box */}
            <div className="rounded-2xl bg-muted/30 p-3.5 space-y-1 border border-border">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase text-muted-foreground">
                <span>Teks Ukiran Laser di Tutup Box:</span>
                <span>{o.grafirOption || "Grafir Kayu"}</span>
              </div>
              <div className="font-display text-sm font-bold text-primary">"{o.customText}"</div>
            </div>

            {/* Kartu Ucapan Wax */}
            {o.card && (
              <div className="rounded-2xl bg-muted/30 p-3.5 space-y-1 border border-border">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase text-muted-foreground">
                  <span>Kartu Ucapan Wax Seal:</span>
                  <span className="text-accent font-bold">✓ Disertakan</span>
                </div>
                <div className="text-xs italic text-foreground/80">
                  "{o.cardMsg || "Pesan ucapan kado spesial"}"
                </div>
              </div>
            )}
          </div>

          {/* Right: 16 Foto Kenangan & Alamat Spesifik Kurir */}
          <div className="space-y-4">
            {/* 16 Uploaded Photos Grid */}
            <div className="rounded-2xl border border-border bg-card p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase text-muted-foreground">
                  16 Foto Kenangan dalam Spinning Box:
                </span>
                <span className="text-[10px] text-muted-foreground">Klik foto untuk perbesar</span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {(o.photos && o.photos.length > 0 ? o.photos : config.defaultPhotos).map(
                  (photo, pIdx) => (
                    <div
                      key={pIdx}
                      onClick={() => setZoomPhotoUrl(photo)}
                      className="group relative aspect-square rounded-xl overflow-hidden border border-border bg-black cursor-pointer hover:border-primary transition"
                      title={`Klik untuk perbesar Foto #${pIdx + 1}`}
                    >
                      <img
                        src={photo}
                        alt={`Foto #${pIdx + 1}`}
                        className="h-full w-full object-cover group-hover:scale-105 transition"
                      />
                      <div className="absolute top-1 left-1 flex size-4 items-center justify-center rounded-full bg-black/80 text-[8px] font-bold text-white">
                        {pIdx + 1}
                      </div>
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition">
                        <Eye className="size-3.5" />
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Alamat Pengiriman Spesifik & Patokan Kurir */}
            <div className="rounded-2xl bg-muted/30 p-3.5 space-y-2 border border-border text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase text-muted-foreground">
                  Alamat Pengiriman & Kurir:
                </span>
                <span className="font-bold text-primary">{o.courier}</span>
              </div>

              <div className="space-y-1">
                <div className="font-bold text-foreground">
                  {o.name} ({o.phone})
                </div>
                <div className="text-muted-foreground leading-relaxed">{o.street || o.address}</div>
                {o.subdistrict && o.district && (
                  <div className="text-muted-foreground">
                    Kel. {o.subdistrict}, Kec. {o.district}, {o.city}, {o.province} {o.postalCode}
                  </div>
                )}
              </div>

              {/* Highlighted Patokan Kurir (Biar kurir ga bingung) */}
              <div className="rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-950 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-200">
                <div className="font-bold flex items-center gap-1.5 mb-0.5">
                  <MapPin className="size-3.5 text-amber-600" />
                  <span>Patokan Kurir:</span>
                </div>
                <div className="text-[11px] font-semibold">
                  {o.benchmark || "Pagar hitam kayu, seberang Indomaret Lowokwaru"}
                </div>
                {o.courierNote && (
                  <div className="text-[10px] text-amber-800/80 dark:text-amber-300/80 mt-1">
                    Catatan: {o.courierNote}
                  </div>
                )}
              </div>

              {/* Nomor Resi */}
              <div className="flex items-center justify-between pt-1 border-t border-border">
                <span className="text-muted-foreground">Nomor Resi:</span>
                <span className="font-mono font-bold text-primary">
                  {o.resi ? o.resi : "Sedang disiapkan workshop"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CARD ACTION BUTTONS */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
          {/* Toggle System Logs */}
          <button
            type="button"
            onClick={() => toggleOrderLog(o.id)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold hover:bg-muted transition"
          >
            <FileText className="size-3.5 text-primary" />
            <span>Riwayat Log Alur ({o.logs.length})</span>
            {isLogsOpen ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
          </button>

          {/* Primary Context Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {/* If Draft Proof Ready for Review */}
            {isProofing && (
              <button
                onClick={() => setProofOrder(o)}
                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-soft hover:bg-indigo-700 transition"
              >
                <Eye className="size-3.5" />
                <span>Review Draft Desain Digital</span>
              </button>
            )}

            {/* If Waiting for Payment */}
            {isPendingPay && (
              <button
                onClick={() => setPayOrder(o)}
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2 text-xs font-bold text-accent-foreground shadow-soft hover:opacity-95 transition"
              >
                <CreditCard className="size-3.5" />
                <span>Bayar Sekarang ({rupiah(o.total)})</span>
              </button>
            )}

            {/* If Shipped: Confirm Receipt */}
            {isShipped && (
              <button
                onClick={() => handleMarkReceived(o.id)}
                className="inline-flex items-center gap-1.5 rounded-full bg-wood px-5 py-2 text-xs font-bold text-primary-foreground shadow-soft hover:opacity-95 transition"
              >
                <CheckCheck className="size-3.5" />
                <span>Konfirmasi Paket Diterima</span>
              </button>
            )}

            {/* If Delivered: Give Review */}
            {isDelivered && (
              <button
                onClick={() => {
                  setReviewOrderId(o.id);
                  setReviewProduct(o.product);
                  setShowReviewModal(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-wood px-5 py-2 text-xs font-bold text-primary-foreground shadow-xs hover:opacity-95 transition"
              >
                <Star className="size-3.5 fill-amber-300 text-amber-300" />
                <span>Beri Ulasan Produk Ini ⭐</span>
              </button>
            )}
          </div>
        </div>

        {/* ACCORDION SYSTEM TIMELINE LOGS */}
        {isLogsOpen && (
          <div className="rounded-2xl border border-border bg-muted/20 p-4 space-y-3">
            <div className="text-xs font-bold text-foreground">
              Log Alur Proses Bisnis (#{o.id})
            </div>
            <div className="space-y-0 relative border-l-2 border-border ml-2 text-xs">
              {o.logs.map((log, lIdx) => (
                <div key={lIdx} className="relative pl-5 pb-3 last:pb-0">
                  <span className="absolute -left-1.5 top-1 size-2.5 rounded-full bg-primary ring-2 ring-card" />
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground">{log.time}</span>
                    <span className="rounded bg-secondary px-1.5 py-0.2 text-[9px] font-bold text-primary">
                      {log.lane}
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-0.5 leading-relaxed">{log.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
