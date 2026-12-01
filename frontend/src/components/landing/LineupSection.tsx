import { rupiah } from "@/shared/ksg";

export function LineupSection() {
  return (
    <section id="lineup" className="mx-auto max-w-6xl px-6 py-12 md:py-16 space-y-8">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Katalog Warna & Bahan
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
          4 Varian Kayu & Warna Estetik
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Disesuaikan dengan selera estetika dan nuansa ruangan kamar atau meja kerjamu.
        </p>
      </div>

      {/* Real Lineup Photo Banner */}
      <div className="rounded-3xl border border-border bg-card p-5 shadow-soft space-y-5">
        <div className="rounded-2xl overflow-hidden border border-border bg-black/5">
          <img
            src="/spinning-box-lineup.jpg"
            alt="Perbandingan 4 Varian Spinning Box: Pine Wood, Brown Oak, Frosty White Oak, Walnut Supreme"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="rounded-2xl bg-secondary/40 p-3.5 space-y-1 border border-border/60">
            <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
              Kayu Solid Premium
            </span>
            <div className="font-display font-bold text-sm text-foreground">Pine Wood</div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              100% Kayu Pinus Solid alami bertekstur serat hangat
            </p>
            <div className="pt-1.5 font-bold text-primary">{rupiah(279000)}</div>
          </div>

          <div className="rounded-2xl bg-secondary/40 p-3.5 space-y-1 border border-border/60">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
              Model Lite
            </span>
            <div className="font-display font-bold text-sm text-foreground">Brown Oak</div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Nuansa serat kayu cokelat natural yang hangat & elegan
            </p>
            <div className="pt-1.5 font-bold text-primary">{rupiah(229000)}</div>
          </div>

          <div className="rounded-2xl bg-secondary/40 p-3.5 space-y-1 border border-border/60">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
              Model Lite
            </span>
            <div className="font-display font-bold text-sm text-foreground">Frosty White Oak</div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Warna putih abu bersih minimalis bernuansa modern
            </p>
            <div className="pt-1.5 font-bold text-primary">{rupiah(229000)}</div>
          </div>

          <div className="rounded-2xl bg-secondary/40 p-3.5 space-y-1 border border-border/60">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
              Model Lite
            </span>
            <div className="font-display font-bold text-sm text-foreground">Walnut Supreme</div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Nuansa cokelat pekat espresso mewah berkelas
            </p>
            <div className="pt-1.5 font-bold text-primary">{rupiah(229000)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
