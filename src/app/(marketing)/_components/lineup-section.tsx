import Image from "next/image";

import { rupiah } from "@/lib/utils";

const variants = [
  {
    tag: "Kayu Solid Premium",
    tagClassName: "text-primary",
    name: "Pine Wood",
    description: "100% Kayu Pinus Solid alami bertekstur serat hangat",
    price: 279000,
  },
  {
    tag: "Model Lite",
    tagClassName: "text-muted-foreground",
    name: "Brown Oak",
    description: "Nuansa serat kayu cokelat natural yang hangat & elegan",
    price: 229000,
  },
  {
    tag: "Model Lite",
    tagClassName: "text-muted-foreground",
    name: "Frosty White Oak",
    description: "Warna putih abu bersih minimalis bernuansa modern",
    price: 229000,
  },
  {
    tag: "Model Lite",
    tagClassName: "text-muted-foreground",
    name: "Walnut Supreme",
    description: "Nuansa cokelat pekat espresso mewah berkelas",
    price: 229000,
  },
];

export function LineupSection() {
  return (
    <section id="lineup" className="mx-auto max-w-6xl space-y-8 px-6 py-12 md:py-16">
      <div className="mx-auto max-w-xl space-y-2 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Katalog Warna &amp; Bahan
        </span>
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          4 Varian Kayu &amp; Warna Estetik
        </h2>
        <p className="text-xs text-muted-foreground sm:text-sm">
          Disesuaikan dengan selera estetika dan nuansa ruangan kamar atau meja
          kerjamu.
        </p>
      </div>

      <div className="space-y-5 rounded-3xl border border-border bg-card p-5 shadow-soft">
        <div className="relative aspect-[16/7] overflow-hidden rounded-2xl border border-border bg-black/5">
          <Image
            src="/spinning-box-lineup.jpg"
            alt="Perbandingan 4 Varian Spinning Box: Pine Wood, Brown Oak, Frosty White Oak, Walnut Supreme"
            fill
            sizes="(max-width: 1024px) 100vw, 1104px"
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          {variants.map((variant) => (
            <div
              key={variant.name}
              className="space-y-1 rounded-2xl border border-border/60 bg-secondary/40 p-3.5"
            >
              <span
                className={`text-[10px] font-bold uppercase tracking-wider ${variant.tagClassName}`}
              >
                {variant.tag}
              </span>
              <div className="font-display text-sm font-bold text-foreground">
                {variant.name}
              </div>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {variant.description}
              </p>
              <div className="pt-1.5 font-bold text-primary">
                {rupiah(variant.price)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
