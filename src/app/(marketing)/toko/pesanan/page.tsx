import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { StoreHistory } from "@/app/(marketing)/toko/_components/store-history";

export const metadata: Metadata = {
  title: "Pesanan Saya",
  description:
    "Riwayat pesanan kado kayu yang tersimpan di perangkat ini, lengkap dengan status dan resi terbaru.",
};

export default function TokoHistoryPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-8">
      <Link
        href="/toko"
        className="mb-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Kembali ke katalog
      </Link>
      <StoreHistory />
    </div>
  );
}
