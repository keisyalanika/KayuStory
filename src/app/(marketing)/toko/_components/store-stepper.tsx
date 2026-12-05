"use client";

import { cn } from "@/lib/utils";

const steps = [
  { title: "Kustomisasi & Foto", short: "Kustom" },
  { title: "Pengiriman", short: "Kirim" },
  { title: "Konfirmasi", short: "Konfirmasi" },
];

export function StoreStepper({
  step,
  onSelect,
  locked,
}: {
  step: number;
  onSelect: (step: number) => void;
  locked?: boolean;
}) {
  return (
    <div className="mb-5 grid grid-cols-3 gap-2">
      {steps.map((item, index) => {
        const completed = index < step;
        const active = index === step;
        const disabled = locked || index > step;

        return (
          <button
            key={item.title}
            type="button"
            onClick={() => onSelect(index)}
            disabled={disabled}
            className={cn(
              "rounded-2xl border p-2.5 text-center transition",
              active
                ? "border-primary bg-primary/10 shadow-xs"
                : completed
                  ? "border-border bg-card text-foreground hover:bg-secondary"
                  : "border-transparent bg-muted/40 text-muted-foreground",
              disabled && "cursor-not-allowed",
            )}
          >
            <span
              className={cn(
                "mx-auto mb-1 flex size-6 items-center justify-center rounded-full text-xs font-bold",
                completed
                  ? "bg-accent text-accent-foreground"
                  : active
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground",
              )}
            >
              {completed ? "✓" : index + 1}
            </span>
            <span className="block truncate text-[10px] font-semibold sm:text-xs">
              <span className="sm:hidden">{item.short}</span>
              <span className="hidden sm:inline">{item.title}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
