import {
  Camera,
  Check,
  RotateCcw,
  ShoppingBag,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { VideoReel } from "@/app/(marketing)/_components/video-reel";
import { siteConfig } from "@/lib/config/site";

type Highlight = {
  icon?: LucideIcon;
  dot?: boolean;
  title: string;
  description: string;
};

const highlights: Highlight[] = [
  {
    icon: RotateCcw,
    title: "Mekanisme Putar Presisi",
    description:
      "Tuas samping kayu halus, memutar hingga 15–16 cetakan foto kenangan tanpa macet.",
  },
  {
    dot: true,
    title: "Lampu LED Warm White",
    description:
      "Pendaran lampu estetik di dalam box menciptakan suasana hangat dan tenang di ruangan kamar.",
  },
  {
    icon: Zap,
    title: "Charger Port Type-C",
    description:
      "Praktis dan modern tanpa repot ganti baterai, cukup hubungkan kabel charger Type-C.",
  },
  {
    icon: Check,
    title: "Gratis Cetak & Pasang Foto",
    description:
      "Kirimkan foto Anda, tim kami akan mencetak di kertas foto tebal dan memasangnya siap berputar.",
  },
];

export function VideoDemoSection() {
  return (
    <section
      id="video"
      className="border-t border-border bg-card/50 py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-6">
        <div className="mx-auto max-w-2xl space-y-2 text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Mekanisme Putar Halus 360°
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Saksikan bagaimana tuas kayu presisi memutar belasan foto kenangan
            berharga dengan pendaran cahaya LED warm yang syahdu.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-20">
          <VideoReel />

          <div className="space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Kualitas Pengerjaan
              </span>
              <h3 className="font-display text-xl font-bold sm:text-2xl">
                Setiap Putaran Menyimpan Cerita Indah
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Video memperlihatkan mekanisme putar hand-crafted dari workshop
                Kayu Story. Tuas kayu dapat diputar 360 derajat untuk
                memperlihatkan urutan foto spesial bersama pasangan, sahabat,
                atau keluarga secara berurutan.
              </p>
            </div>

            <div className="grid gap-3 text-xs sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="space-y-1 rounded-2xl border border-border bg-card p-3.5 shadow-xs"
                >
                  <div className="flex items-center gap-2 font-bold text-foreground">
                    {item.dot ? (
                      <span className="size-2 rounded-full bg-amber-400" />
                    ) : item.icon ? (
                      <item.icon
                        className="size-4 text-primary"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span>{item.title}</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/toko"
                className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95"
              >
                <ShoppingBag className="size-4" aria-hidden="true" />
                <span>Pesan Spinning Box Sekarang</span>
              </Link>

              <a
                href={siteConfig.instagram.reelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4.5 py-2.5 text-xs font-semibold text-foreground transition hover:bg-muted"
              >
                <Camera
                  className="size-4 text-pink-600"
                  aria-hidden="true"
                />
                <span>Tonton di Instagram Reels</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
