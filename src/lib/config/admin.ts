export const adminModules = [
  {
    id: "overview",
    href: "/admin",
    label: "Dashboard Penjualan",
    shortLabel: "Dashboard",
    title: "Dashboard Penjualan & Alur Kerja",
  },
  {
    id: "orders",
    href: "/admin/orders",
    label: "Manajemen Pesanan",
    shortLabel: "Pesanan",
    title: "Semua Pesanan Kado Kayu",
  },
  {
    id: "products",
    href: "/admin/products",
    label: "Manajemen Produk",
    shortLabel: "Produk",
    title: "Manajemen Produk Spinning Box",
  },
  {
    id: "produksi",
    href: "/admin/produksi",
    label: "Kanban Produksi",
    shortLabel: "Produksi",
    title: "Kanban Produksi & Pengiriman",
  },
  {
    id: "shipping",
    href: "/admin/shipping",
    label: "Pengaturan Ongkir",
    shortLabel: "Ongkir",
    title: "Pengaturan Ongkir per Wilayah",
  },
  {
    id: "finance",
    href: "/admin/finance",
    label: "Laporan Keuangan",
    shortLabel: "Keuangan",
    title: "Laporan Keuangan & Arus Kas",
  },
] as const;

export type AdminModuleId = (typeof adminModules)[number]["id"];

export const orderStatuses = [
  "Menunggu Bayar",
  "Kedaluwarsa",
  "Lunas",
  "Desain",
  "Review Draft",
  "Revisi Diminta",
  "Desain Disetujui",
  "Produksi",
  "Dikirim",
  "Diterima",
] as const;

export const incomingStatuses = ["Lunas"] as const;
export const reviewStatuses = ["Review Draft", "Revisi Diminta"] as const;
export const workingStatuses = [
  "Desain",
  "Desain Disetujui",
  "Produksi",
] as const;

export const kanbanColumns = [
  {
    id: "masuk",
    label: "Pesan Masuk",
    statuses: ["Lunas"],
  },
  {
    id: "dikerjakan",
    label: "Dikerjakan",
    statuses: ["Desain", "Desain Disetujui", "Produksi"],
  },
  {
    id: "review",
    label: "Menunggu Review Pelanggan",
    statuses: ["Review Draft", "Revisi Diminta"],
  },
  {
    id: "dikirim",
    label: "Dikirim",
    statuses: ["Dikirim"],
  },
  {
    id: "selesai",
    label: "Selesai",
    statuses: ["Diterima"],
  },
] as const;

export type KanbanColumnId = (typeof kanbanColumns)[number]["id"];

export function kanbanColumnForStatus(
  status: string,
): KanbanColumnId | null {
  const column = kanbanColumns.find((item) =>
    (item.statuses as readonly string[]).includes(status),
  );

  return column?.id ?? null;
}

export const paidExcludedStatuses = ["Menunggu Bayar", "Kedaluwarsa"] as const;

export const adminConfig = {
  hppPerOrder: 55000,
  defaultPhoto: "/catalog-kayu-story.jpg",
} as const;
