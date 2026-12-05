import { cn } from "@/lib/utils";

export function FieldError({
  message,
  className,
}: {
  message?: string;
  className?: string;
}) {
  if (!message) {
    return null;
  }

  return (
    <p className={cn("mt-1 text-[10px] font-semibold text-destructive", className)}>
      {message}
    </p>
  );
}
