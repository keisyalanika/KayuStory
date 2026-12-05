import Image from "next/image";

import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <Image
      src={
        variant === "light"
          ? "/kayu-story-logo-white.png"
          : "/kayu-story-logo.png"
      }
      alt={`${siteConfig.name} · ${siteConfig.tagline}`}
      width={180}
      height={48}
      priority
      className={cn("h-9 w-auto object-contain sm:h-10", className)}
    />
  );
}
