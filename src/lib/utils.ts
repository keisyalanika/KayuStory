import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function rupiah(value: number) {
  return `Rp${Number(value || 0).toLocaleString("id-ID")}`;
}

export function formatCount(value: number) {
  if (value >= 1_000_000) {
    return `${Number((value / 1_000_000).toFixed(1)).toLocaleString("id-ID")}M`;
  }

  if (value >= 1_000) {
    return `${Number((value / 1_000).toFixed(1)).toLocaleString("id-ID")}K`;
  }

  return value.toLocaleString("id-ID");
}

export function formatDate(value: Date | string | null) {
  if (!value) {
    return "";
  }

  const date = value instanceof Date ? value : new Date(value);

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(value: Date | string | null) {
  if (!value) {
    return "";
  }

  const date = value instanceof Date ? value : new Date(value);

  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
