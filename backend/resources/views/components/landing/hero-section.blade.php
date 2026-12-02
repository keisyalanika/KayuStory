@props(['reviewCount'])

<section class="mx-auto grid max-w-6xl items-center gap-8 px-6 pt-6 pb-12 md:grid-cols-2 md:gap-12 md:pt-8 md:pb-14">
    <div class="space-y-4">
        <div class="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3.5 py-1 text-xs font-semibold text-foreground/80">
            <span class="size-1.5 rounded-full bg-wood"></span>
            <span>Handcrafted Solid Wood Keepsake Box</span>
        </div>

        <h1 class="font-display text-3xl font-bold leading-[1.18] tracking-tight text-foreground sm:text-4xl lg:text-[2.85rem]">
            Putar Setiap Kenangan dalam Kilau Lampu Hangat.
        </h1>

        <p class="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            Kotak kado kayu berputar personal dengan mekanisme 360° yang halus, pencahayaan LED warm
            white, dan colokan modern Type-C. Sempurna untuk merayakan momen anniversary, wisuda, atau
            ulang tahun orang tercinta.
        </p>

        <div class="flex flex-wrap items-center gap-2.5 pt-1">
            <a href="{{ route('store') }}" class="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-3 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95 sm:text-sm">
                <span>Pilih Spinning Box Kamu</span>
                <x-lucide-arrow-right class="size-4" />
            </a>

            <a href="#video" class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4.5 py-3 text-xs font-semibold text-foreground transition hover:bg-muted sm:text-sm">
                <x-lucide-play class="size-4 fill-primary/20 text-primary" />
                <span>Tonton Video Produk</span>
            </a>

            <a href="#koleksi" class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-3 text-xs font-semibold text-muted-foreground transition hover:text-foreground sm:text-sm">
                <span>Katalog &amp; Spesifikasi</span>
            </a>
        </div>

        <div class="flex flex-wrap items-center gap-3 border-t border-border/70 pt-2.5 text-xs text-muted-foreground">
            <div class="flex items-center gap-1.5">
                <div class="flex items-center gap-0.5">
                    @foreach (range(1, 5) as $star)
                        <x-lucide-star class="size-3.5 fill-amber-400 text-amber-400" />
                    @endforeach
                </div>
                <span class="font-medium text-foreground">Rating 5.0 / 5</span>
            </div>
            <span>·</span>
            <span>Berdasarkan {{ $reviewCount }}+ ulasan pembeli terverifikasi</span>
            <span>·</span>
            <span class="font-medium text-primary">100% Buatan Pengrajin Lokal</span>
        </div>
    </div>

    <div class="relative">
        <div class="group relative aspect-square overflow-hidden rounded-3xl border border-border bg-black/5 shadow-soft">
            <img src="/spinning-box-pine-premium.jpg" alt="Spinning Box Premium Kayu Pinus Solid Kayu Story" class="h-full w-full object-cover transition duration-500 group-hover:scale-102">
        </div>

        <div class="absolute -bottom-4 -left-4 space-y-1 rounded-2xl border border-border bg-card/95 p-4 text-xs shadow-soft backdrop-blur-md">
            <div class="flex items-center gap-1.5 font-bold text-foreground">
                <span class="size-2 rounded-full bg-accent"></span>
                <span>100% Kayu Pinus Solid Pilihan</span>
            </div>
            <div class="text-[11px] text-muted-foreground">
                Lampu LED Warm White · Port Charger Type-C · Free Photo Printing
            </div>
        </div>
    </div>
</section>
