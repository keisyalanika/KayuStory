import {
  ShoppingBag,
  CreditCard,
  Package,
  Star,
  MapPin,
  Search,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  Eye,
  FileText,
  CheckCheck,
  Calendar,
} from "lucide-react";
import { rupiah } from "@/shared/ksg";
import { OrderCard } from "./OrderCard";
import type { TokoReadyState } from "./useTokoState";

export function MyOrdersView({ toko }: { toko: TokoReadyState }) {
  const {
    setActiveTab,
    orders,
    setWizardStep,
    config,
    customText,
    productionSpeed,
    grafirOption,
    cardMsg,
    paymentMethod,
    orderSortBy,
    setOrderSortBy,
    orderFilterStatus,
    setOrderFilterStatus,
    orderSearch,
    setOrderSearch,
    expandedLogs,
    setProofOrder,
    setPayOrder,
    setZoomPhotoUrl,
    setShowReviewModal,
    setReviewOrderId,
    setReviewProduct,
    grafirCost,
    ongkir,
    filteredAndSortedOrders,
    handleMarkReceived,
    toggleOrderLog,
  } = toko;

  return (
    <div className="space-y-6">
      {/* Header & Subtitle */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <Package className="size-6 text-primary" />
            <span>Pesanan Saya</span>
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-bold text-primary">
              {orders.length} Total Pesanan
            </span>
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Lacak semua kado yang dipesan, review draft desain digital, pantau progress workshop,
            dan cek resi pengiriman.
          </p>
        </div>

        <button
          onClick={() => {
            setWizardStep(0);
            setActiveTab("pesan");
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-wood px-5 py-2 text-xs font-bold text-primary-foreground shadow-xs hover:opacity-95 transition"
        >
          <ShoppingBag className="size-3.5" />
          <span>+ Pesan Kado Baru</span>
        </button>
      </div>

      {/* Filter Status Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-border pb-3">
        {[
          { id: "Semua", label: `Semua (${orders.length})` },
          {
            id: "Menunggu Bayar",
            label: `Menunggu Bayar (${orders.filter((o) => o.status === "Menunggu Bayar").length})`,
          },
          {
            id: "Review & Desain",
            label: `Review & Desain (${orders.filter((o) => o.status === "Desain" || o.status === "Review Draft" || o.status === "Revisi Diminta").length})`,
          },
          {
            id: "Produksi & Packing",
            label: `Produksi & Packing (${orders.filter((o) => o.status === "Desain Disetujui" || o.status === "Produksi" || o.status === "Packing").length})`,
          },
          {
            id: "Sedang Dikirim",
            label: `Sedang Dikirim (${orders.filter((o) => o.status === "Dikirim").length})`,
          },
          {
            id: "Selesai",
            label: `Selesai (${orders.filter((o) => o.status === "Diterima").length})`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setOrderFilterStatus(tab.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              orderFilterStatus === tab.id
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search & "Urutkan" Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card border border-border p-3 shadow-xs">
        {/* Search Box */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3.5 top-2.5 size-4 text-muted-foreground" />
          <input
            type="text"
            value={orderSearch}
            onChange={(e) => setOrderSearch(e.target.value)}
            placeholder={`Cari kode pesanan (cth: ${config.defaultOrderId}) atau nama produk...`}
            className="input pl-9 py-1.5 text-xs w-full"
          />
        </div>

        {/* Sort Selector ("Urutkan") */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
            <ArrowUpDown className="size-3.5" />
            <span>Urutkan:</span>
          </span>
          <select
            value={orderSortBy}
            onChange={(e) =>
              setOrderSortBy(
                e.target.value as
                  "terbaru" | "terlama" | "progress" | "harga-tinggi" | "harga-rendah",
              )
            }
            className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground cursor-pointer"
          >
            <option value="terbaru">Pesanan Terbaru</option>
            <option value="terlama">Pesanan Terlama</option>
            <option value="progress">Status Alur Terdepan</option>
            <option value="harga-tinggi">Total Belanja Tertinggi</option>
            <option value="harga-rendah">Total Belanja Terendah</option>
          </select>
        </div>
      </div>

      {/* LIST OF ALL ORDERS (TAMPIL SEMUA, BUKAN CUMA 1) */}
      {filteredAndSortedOrders.length === 0 ? (
        <div className="rounded-3xl border border-border bg-card p-12 text-center space-y-3">
          <Package className="mx-auto size-12 text-muted-foreground/40" />
          <h3 className="font-display text-lg font-bold">Tidak ada pesanan ditemukan</h3>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            {orderSearch
              ? `Tidak ada pesanan yang sesuai dengan kata kunci "${orderSearch}".`
              : "Belum ada pesanan pada kategori ini."}
          </p>
          <button
            onClick={() => {
              setOrderFilterStatus("Semua");
              setOrderSearch("");
            }}
            className="rounded-full border border-border px-4 py-1.5 text-xs font-semibold hover:bg-muted"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredAndSortedOrders.map((o) => (
            <OrderCard key={o.id} toko={toko} order={o} />
          ))}
        </div>
      )}
    </div>
  );
}
