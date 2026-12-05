"use client";

import dynamic from "next/dynamic";

import type { AdminOrder } from "@/types/admin";

const KanbanBoard = dynamic(
  () =>
    import("@/app/admin/_components/kanban/kanban-board").then(
      (module) => module.KanbanBoard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="grid gap-4 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-72 animate-pulse rounded-3xl border border-border bg-muted/40"
          />
        ))}
      </div>
    ),
  },
);

export function KanbanClient({ orders }: { orders: AdminOrder[] }) {
  // Only remount when the set of orders changes. Status/resi changes are
  // handled optimistically inside the board so drag & drop stays smooth.
  const boardKey = orders
    .map((order) => order.id)
    .sort()
    .join("|");

  return <KanbanBoard key={boardKey} orders={orders} />;
}
