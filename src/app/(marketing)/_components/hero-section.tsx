import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/lib/config/site";

export function HeroSection() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 pt-12 pb-16 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:pt-20 md:pb-24">
      <div className="space-y-4">
        <h1 className="font-display text-3xl font-bold leading-[1.18] tracking-tight text-foreground sm:text-4xl lg:text-[2.85rem]">
          Putar Setiap Kenangan dalam Kilau Lampu Hangat.
        </h1>

        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
          Kotak kado kayu berputar personal dengan mekanisme 360° yang halus,
          pencahayaan LED warm white, dan colokan modern Type-C. Sempurna untuk
          merayakan momen anniversary, wisuda, atau ulang tahun orang tercinta.
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Link
            href="/toko"
            className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-3 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95 sm:text-sm"
          >
            <span>Pilih Spinning Box Kamu</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          <a
            href="#video"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4.5 py-3 text-xs font-semibold text-foreground transition hover:bg-muted sm:text-sm"
          >
            <Play
              className="size-4 fill-primary/20 text-primary"
              aria-hidden="true"
            />
            <span>Tonton Video Produk</span>
          </a>
        </div>

        <p className="pt-2 text-[11px] font-medium text-muted-foreground">
          {siteConfig.moments.join(" · ")}
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-[480px]">
        <div className="group relative aspect-square overflow-hidden rounded-3xl border border-border bg-black/5 shadow-soft">
          <Image
            src="/spinning-box-pine-premium.jpg"
            alt="Spinning Box Premium Kayu Pinus Solid Kayu Story"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 480px"
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </div>
    </section>
  );
}
