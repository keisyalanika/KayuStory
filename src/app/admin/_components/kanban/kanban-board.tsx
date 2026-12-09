"use client";

import {
  DragDropContext,
  Droppable,
  type DropResult,
} from "@hello-pangea/dnd";
import { Inbox } from "lucide-react";
import { useState } from "react";

import { KanbanCard } from "@/app/admin/_components/kanban/kanban-card";
import { KanbanPreviewDialog } from "@/app/admin/_components/kanban/kanban-preview-dialog";
import { KanbanResiDialog } from "@/app/admin/_components/kanban/kanban-resi-dialog";
import { useAdminOrderActions } from "@/hooks/use-admin-order-actions";
import { useAdminToast } from "@/hooks/use-admin-toast";
import {
  kanbanColumnForStatus,
  kanbanColumns,
  type KanbanColumnId,
} from "@/lib/config/admin";
import { cn } from "@/lib/utils";
import type { AdminOrder } from "@/types/admin";

type KanbanColumns = Record<KanbanColumnId, AdminOrder[]>;

function groupOrders(orders: AdminOrder[]): KanbanColumns {
  const columns = Object.fromEntries(
    kanbanColumns.map((column) => [column.id, [] as AdminOrder[]]),
  ) as KanbanColumns;

  for (const order of orders) {
    const columnId = kanbanColumnForStatus(order.status);

    if (columnId) {
      columns[columnId].push(order);
    }
  }

  return columns;
}

function updateOrderInColumns(
  columns: KanbanColumns,
  orderId: string,
  patch: Partial<AdminOrder>,
): KanbanColumns {
  const next = { ...columns };

  for (const column of kanbanColumns) {
    next[column.id] = next[column.id].map((order) =>
      order.id === orderId ? { ...order, ...patch } : order,
    );
  }

  return next;
}

export function KanbanBoard({ orders }: { orders: AdminOrder[] }) {
  const [columns, setColumns] = useState<KanbanColumns>(() =>
    groupOrders(orders),
  );
  const [resiOrder, setResiOrder] = useState<AdminOrder | null>(null);
  const [previewOrder, setPreviewOrder] = useState<AdminOrder | null>(null);
  const [pendingReviewMove, setPendingReviewMove] = useState<{
    sourceColumn: KanbanColumnId;
    sourceIndex: number;
    destinationIndex: number;
  } | null>(null);
  const [draggedOrder, setDraggedOrder] = useState<AdminOrder | null>(null);
  const { moveOrder } = useAdminOrderActions();
  const pushToast = useAdminToast((state) => state.push);

  const handleDragEnd = (result: DropResult) => {
    setDraggedOrder(null);

    const { source, destination, draggableId } = result;

    if (!destination) {
      return;
    }

    const sourceColumn = source.droppableId as KanbanColumnId;
    const destinationColumn = destination.droppableId as KanbanColumnId;

    if (
      sourceColumn === destinationColumn &&
      source.index === destination.index
    ) {
      return;
    }

    if (destinationColumn === "masuk" && sourceColumn !== "masuk") {
      const dragged = columns[sourceColumn][source.index];

      if (dragged && dragged.status !== "Lunas") {
        pushToast(
          "Pesanan yang sudah diproses tidak bisa dikembalikan ke Pesan Masuk.",
          "error",
        );

        return;
      }
    }

    if (destinationColumn === "review" && sourceColumn !== "review") {
      const dragged = columns[sourceColumn][source.index];

      if (dragged) {
        setPreviewOrder(dragged);
        setPendingReviewMove({
          sourceColumn,
          sourceIndex: source.index,
          destinationIndex: destination.index,
        });
      }

      return;
    }

    const previousColumns = columns;
    const next = { ...columns };

    next[sourceColumn] = [...columns[sourceColumn]];
    next[destinationColumn] = [...columns[destinationColumn]];
    const [moved] = next[sourceColumn].splice(source.index, 1);
    next[destinationColumn].splice(destination.index, 0, moved);
    setColumns(next);

    if (sourceColumn === destinationColumn) {
      return;
    }

    moveOrder.mutate(
      {
        orderId: draggableId,
        targetColumn: destinationColumn,
      },
      {
        onSuccess: (data) => {
          setColumns((current) =>
            updateOrderInColumns(current, data.id, {
              status: data.status,
              resi: data.resi ?? "",
              previewVideoUrl: data.previewVideoUrl ?? "",
            }),
          );
        },
        onError: () => {
          setColumns(previousColumns);
        },
      },
    );
  };

  const totalOrders = kanbanColumns.reduce(
    (total, column) => total + columns[column.id].length,
    0,
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-base font-bold">Kanban Produksi</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Geser kartu antar kolom untuk mengubah status pesanan.{" "}
          {totalOrders} pesanan aktif. Geser ke samping untuk melihat kolom
          lainnya.
        </p>
      </div>

      <DragDropContext
        onDragStart={(start) => {
          const columnId = start.source.droppableId as KanbanColumnId;
          setDraggedOrder(columns[columnId][start.source.index] ?? null);
        }}
        onDragEnd={handleDragEnd}
      >
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3">
          {kanbanColumns.map((column) => {
            const columnOrders = columns[column.id];
            const isIncomingLocked =
              column.id === "masuk" &&
              Boolean(draggedOrder && draggedOrder.status !== "Lunas");

            return (
              <Droppable
                key={column.id}
                droppableId={column.id}
                isDropDisabled={isIncomingLocked}
              >
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={cn(
                      "flex min-h-[420px] w-[84vw] max-w-[280px] shrink-0 snap-start flex-col rounded-3xl border border-border bg-muted/20 p-3 transition sm:w-[280px]",
                      snapshot.isDraggingOver &&
                        "border-primary/50 bg-primary/5",
                      isIncomingLocked && "opacity-50",
                    )}
                  >
                    <div className="mb-2 flex items-center justify-between px-1">
                      <h3 className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                        {column.label}
                      </h3>
                      <span className="flex size-5 items-center justify-center rounded-full bg-card text-[10px] font-bold text-foreground shadow-xs">
                        {columnOrders.length}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-2">
                      {columnOrders.map((order, index) => (
                        <KanbanCard
                          key={order.id}
                          order={order}
                          index={index}
                          onUpdateResi={setResiOrder}
                          onUpdatePreview={(target) => {
                            setPendingReviewMove(null);
                            setPreviewOrder(target);
                          }}
                        />
                      ))}

                      {provided.placeholder}

                      {columnOrders.length === 0 ? (
                        <div className="flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-border/70 px-4 py-8 text-center text-[10px] text-muted-foreground">
                          <Inbox className="size-5 opacity-50" aria-hidden="true" />
                          Belum ada pesanan
                        </div>
                      ) : null}
                    </div>
                  </div>
                )}
              </Droppable>
            );
          })}
        </div>
      </DragDropContext>

      {resiOrder ? (
        <KanbanResiDialog
          key={`${resiOrder.id}-${resiOrder.resi}`}
          order={resiOrder}
          onClose={() => setResiOrder(null)}
          onSaved={(resi) => {
            setColumns((current) =>
              updateOrderInColumns(current, resiOrder.id, {
                resi,
                status: "Dikirim",
              }),
            );
            setResiOrder(null);
          }}
        />
      ) : null}

      {previewOrder ? (
        <KanbanPreviewDialog
          key={`${previewOrder.id}-${previewOrder.previewVideoUrl}`}
          order={previewOrder}
          onClose={() => {
            setPreviewOrder(null);
            setPendingReviewMove(null);
          }}
          onSaved={(previewVideoUrl) => {
            const target = previewOrder;

            setColumns((current) => {
              if (!target) {
                return current;
              }

              if (pendingReviewMove) {
                const next = { ...current };
                const sourceList = [
                  ...current[pendingReviewMove.sourceColumn],
                ];
                const reviewList = [...current.review];
                const [moved] = sourceList.splice(
                  pendingReviewMove.sourceIndex,
                  1,
                );

                if (moved) {
                  reviewList.splice(pendingReviewMove.destinationIndex, 0, {
                    ...moved,
                    status: "Review Draft",
                    previewVideoUrl,
                  });
                }

                next[pendingReviewMove.sourceColumn] = sourceList;
                next.review = reviewList;

                return next;
              }

              return updateOrderInColumns(current, target.id, {
                status: "Review Draft",
                previewVideoUrl,
              });
            });

            setPreviewOrder(null);
            setPendingReviewMove(null);
          }}
        />
      ) : null}
    </div>
  );
}
