"use client";

import { Draggable } from "@hello-pangea/dnd";
import { ArrowRight, GripVertical, Truck, Video } from "lucide-react";
import Link from "next/link";

import { cn, rupiah } from "@/lib/utils";
import type { AdminOrder } from "@/types/admin";

export function KanbanCard({
  order,
  index,
  onUpdateResi,
  onUpdatePreview,
}: {
  order: AdminOrder;
  index: number;
  onUpdateResi: (order: AdminOrder) => void;
  onUpdatePreview: (order: AdminOrder) => void;
}) {
  return (
    <Draggable draggableId={order.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          style={provided.draggableProps.style}
          className={cn(
            "rounded-2xl border border-border bg-card p-3 shadow-xs transition",
            snapshot.isDragging &&
              "border-primary/60 shadow-soft ring-2 ring-primary/20",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1.5">
              <button
                type="button"
                {...(provided.dragHandleProps ?? {})}
                className="flex size-5 shrink-0 cursor-grab items-center justify-center rounded text-muted-foreground transition hover:bg-muted hover:text-foreground active:cursor-grabbing"
                aria-label={`Geser pesanan ${order.id}`}
              >
                <GripVertical className="size-3.5" aria-hidden="true" />
              </button>
              <span className="truncate font-mono text-xs font-bold">
                {order.id}
              </span>
            </div>

            <Link
              href={`/admin/orders/${order.id}`}
              className="flex size-5 shrink-0 items-center justify-center rounded text-muted-foreground transition hover:bg-muted hover:text-foreground"
              aria-label={`Detail pesanan ${order.id}`}
            >
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-2 min-w-0">
            <div className="truncate text-xs font-bold">
              {order.customerName}
            </div>
            <div className="truncate text-[11px] text-muted-foreground">
              {order.productName}
            </div>
            <div className="mt-1 text-xs font-semibold text-primary">
              {rupiah(order.total)}
            </div>

            {order.isNeedPreview || order.previewVideoUrl ? (
              <div className="mt-2 flex flex-wrap items-center gap-1">
                {order.isNeedPreview ? (
                  <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[9px] font-bold text-amber-700">
                    Perlu Preview
                  </span>
                ) : null}
                {order.previewVideoUrl ? (
                  <a
                    href={order.previewVideoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onPointerDown={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[9px] font-bold text-primary transition hover:bg-muted"
                  >
                    <Video className="size-2.5" aria-hidden="true" />
                    Video Preview
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          {order.status === "Review Draft" ||
          order.status === "Revisi Diminta" ? (
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => onUpdatePreview(order)}
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-2 py-1.5 text-[10px] font-bold text-primary shadow-xs transition hover:bg-muted"
            >
              <Video className="size-3" aria-hidden="true" />
              {order.previewVideoUrl
                ? "Ubah Video Preview"
                : "Isi Video Preview"}
            </button>
          ) : null}

          {order.status === "Dikirim" ? (
            <button
              type="button"
              onClick={() => onUpdateResi(order)}
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-wood px-2 py-1.5 text-[10px] font-bold text-primary-foreground shadow-xs transition hover:opacity-95"
            >
              <Truck className="size-3" aria-hidden="true" />
              {order.resi ? "Ubah Resi" : "Update Resi Pengiriman"}
            </button>
          ) : null}
        </div>
      )}
    </Draggable>
  );
}
