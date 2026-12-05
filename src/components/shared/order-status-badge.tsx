import { statusToneClasses } from "@/lib/status-tone";
import { cn } from "@/lib/utils";

export function OrderStatusBadge({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
        statusToneClasses(status),
        className,
      )}
    >
      {status || "Tanpa Status"}
    </span>
  );
}
