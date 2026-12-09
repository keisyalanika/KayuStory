import {
  ArrowLeft,
  CreditCard,
  ExternalLink,
  FolderOpen,
  ImageIcon,
  MapPin,
  MessageSquare,
  Package,
  Palette,
  Phone,
  User,
  Video,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { OrderPhotoGallery } from "@/app/admin/_components/order-photo-gallery";
import { OrderResiForm } from "@/app/admin/_components/order-resi-form";
import { OrderPhotosDownloadButton } from "@/app/admin/_components/order-photos-download-button";
import { StatusBadge } from "@/app/admin/_components/status-badge";
import { EngravingDownload } from "@/components/shared/engraving/engraving-download";
import { rupiah } from "@/lib/utils";
import type { AdminOrder } from "@/types/admin";

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
        <Icon className="size-3.5" aria-hidden="true" />
        {label}
      </span>
      <span className="min-w-0 max-w-[62%] break-words text-right font-medium text-foreground sm:max-w-[280px]">
        {value || "-"}
      </span>
    </div>
  );
}

export function OrderDetailView({ order }: { order: AdminOrder }) {
  const photos = order.photos.slice(0, 16);
  const uploadedPhotos = photos.filter((photo) =>
    photo.startsWith("https://res.cloudinary.com/"),
  );
  const defaultPhotos = photos.length - uploadedPhotos.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Semua Pesanan
          </Link>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <h2 className="font-display text-2xl font-bold">#{order.id}</h2>
            <StatusBadge status={order.status} />
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {order.orderedAt} · {order.paymentMethod || "Metode belum diisi"}
          </p>
        </div>

        <div className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-right shadow-xs sm:w-auto sm:px-5">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            Total Tagihan
          </div>
          <div className="font-display text-2xl font-bold text-primary">
            {rupiah(order.total)}
          </div>
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-5">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-2 p-5 pb-3">
              <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-muted-foreground">
                <ImageIcon className="size-3.5" aria-hidden="true" />
                Foto Kenangan
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-muted-foreground">
                  {photos.length} foto
                  {uploadedPhotos.length > 0
                    ? ` · ${uploadedPhotos.length} upload`
                    : " · foto contoh"}
                  {uploadedPhotos.length > 0 && defaultPhotos > 0
                    ? ` · ${defaultPhotos} contoh`
                    : ""}
                </span>
                {order.photos.length > 0 ? (
                  <OrderPhotosDownloadButton orderId={order.id} />
                ) : null}
              </div>
            </div>

            <OrderPhotoGallery photos={photos} />
          </div>

          <div className="space-y-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
            <h3 className="font-display text-base font-bold">
              Detail Pelanggan & Kado
            </h3>

            <div className="space-y-2.5 text-xs">
              <InfoRow icon={User} label="Pelanggan" value={order.customerName} />
              <InfoRow icon={Phone} label="WhatsApp" value={order.phone} />
              <InfoRow
                icon={MapPin}
                label="Alamat"
                value={
                  order.address ||
                  [order.street, order.city, order.province]
                    .filter(Boolean)
                    .join(", ")
                }
              />
              <InfoRow
                icon={MapPin}
                label="Patokan"
                value={order.benchmark}
              />
              <InfoRow
                icon={Package}
                label="Produk"
                value={order.productName}
              />
              <InfoRow
                icon={Palette}
                label="Varian"
                value={order.variantColor || order.grafirOption}
              />
              <InfoRow
                icon={MessageSquare}
                label="Teks Ukiran"
                value={order.customText}
              />
              <InfoRow
                icon={Video}
                label="Preview Produk"
                value={
                  order.isNeedPreview
                    ? "Pelanggan perlu preview"
                    : "Langsung finalisasi"
                }
              />
              {order.previewVideoUrl ? (
                <div className="flex items-start justify-between gap-4">
                  <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                    <Video className="size-3.5" aria-hidden="true" />
                    Video Preview
                  </span>
                  <a
                    href={order.previewVideoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-right font-semibold text-primary underline underline-offset-2"
                  >
                    Buka video
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </div>
              ) : null}
              {order.cardMessage ? (
                <InfoRow
                  icon={MessageSquare}
                  label="Pesan Kartu"
                  value={order.cardMessage}
                />
              ) : null}
              <InfoRow
                icon={FolderOpen}
                label="Folder Drive"
                value={order.driveFolder}
              />
            </div>
          </div>

          {order.engraving ? (
            <div className="space-y-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
              <h3 className="font-display text-base font-bold">
                Desain Ukiran
              </h3>
              <EngravingDownload
                design={order.engraving}
                orderId={order.id}
              />
            </div>
          ) : null}

          <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
            <h3 className="mb-3 font-display text-base font-bold">
              Riwayat Log Pesanan
            </h3>
            <div className="relative ml-2 space-y-0 border-l-2 border-border">
              {order.logs.length === 0 ? (
                <p className="pl-5 text-xs text-muted-foreground">
                  Belum ada log.
                </p>
              ) : (
                order.logs.map((log, index) => (
                  <div
                    key={`${log.time}-${index}`}
                    className="relative pb-3 pl-5 last:pb-0"
                  >
                    <span className="absolute -left-1.5 top-1 size-2.5 rounded-full bg-primary ring-2 ring-card" />
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold">{log.time}</span>
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-[9px] font-semibold text-muted-foreground">
                        {log.lane}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {log.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
            <h3 className="flex items-center gap-1.5 font-display text-base font-bold">
              <CreditCard className="size-4 text-primary" aria-hidden="true" />
              Pembayaran
            </h3>

            <div className="space-y-2.5 text-xs">
              <InfoRow
                icon={CreditCard}
                label="Metode"
                value={order.paymentMethod}
              />
              <InfoRow
                icon={CreditCard}
                label="Total"
                value={rupiah(order.total)}
              />
              <InfoRow
                icon={CreditCard}
                label="Ongkir"
                value={rupiah(order.ongkir)}
              />
            </div>

            {order.midtransOrderId || order.midtransTransactionStatus ? (
              <div className="space-y-2.5 border-t border-border pt-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-muted-foreground">
                    Midtrans
                  </span>
                  {order.midtransTransactionStatus ? (
                    <span className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-primary">
                      {order.midtransTransactionStatus}
                    </span>
                  ) : null}
                </div>
                <InfoRow
                  icon={CreditCard}
                  label="Tipe"
                  value={order.midtransPaymentType}
                />
                <InfoRow
                  icon={CreditCard}
                  label="Order ID"
                  value={order.midtransOrderId}
                />
                <InfoRow
                  icon={CreditCard}
                  label="Transaction ID"
                  value={order.midtransTransactionId}
                />
                <InfoRow
                  icon={CreditCard}
                  label="Dibayar"
                  value={order.midtransPaidAt}
                />
              </div>
            ) : null}
          </div>

          <OrderResiForm orderId={order.id} initialResi={order.resi} />
        </div>
      </div>
    </div>
  );
}
