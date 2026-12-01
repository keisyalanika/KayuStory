import type { Status } from "@/shared/ksg";

export const statusTones: Record<Status, string> = {
  "Menunggu Bayar": "bg-amber-100 text-amber-900 border border-amber-300",
  Kedaluwarsa: "bg-destructive/15 text-destructive border border-destructive/30",
  Lunas: "bg-blue-100 text-blue-900 border border-blue-300",
  Desain: "bg-purple-100 text-purple-900 border border-purple-300",
  "Review Draft": "bg-indigo-100 text-indigo-900 border border-indigo-300",
  "Revisi Diminta": "bg-rose-100 text-rose-900 border border-rose-300",
  "Desain Disetujui": "bg-emerald-100 text-emerald-900 border border-emerald-300",
  Produksi: "bg-amber-100 text-amber-950 border border-amber-400",
  Packing: "bg-orange-100 text-orange-950 border border-orange-300",
  Dikirim: "bg-cyan-100 text-cyan-900 border border-cyan-300",
  Diterima: "bg-accent text-accent-foreground",
};
