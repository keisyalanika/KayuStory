"use client";

import { LayoutGrid, List } from "lucide-react";

import type { AdminProductsView } from "@/hooks/use-admin-products-view";
import { cn } from "@/lib/utils";

export function ProductViewToggle({
  view,
  onChange,
}: {
  view: AdminProductsView;
  onChange: (view: AdminProductsView) => void;
}) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-muted p-1">
      <button
        type="button"
        onClick={() => onChange("table")}
        aria-pressed={view === "table"}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition",
          view === "table"
            ? "bg-card text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <List className="size-3.5" aria-hidden="true" />
        Table
      </button>
      <button
        type="button"
        onClick={() => onChange("card")}
        aria-pressed={view === "card"}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition",
          view === "card"
            ? "bg-card text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <LayoutGrid className="size-3.5" aria-hidden="true" />
        Card
      </button>
    </div>
  );
}
