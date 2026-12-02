@props(['products', 'promoExpiry'])

<section id="koleksi" class="border-t border-border bg-secondary/30 py-12 md:py-16">
    <div class="mx-auto max-w-6xl space-y-8 px-6">
        <div class="mx-auto max-w-xl space-y-2 text-center">
            <span class="text-xs font-bold uppercase tracking-wider text-primary">Katalog Produk</span>
            <h2 class="font-display text-2xl font-bold tracking-tight sm:text-3xl">Pilihan Koleksi Spinning Box</h2>
            <p class="text-xs text-muted-foreground sm:text-sm">
                Tersedia 2 pilihan varian dengan spesifikasi material kayu dan kapasitas yang dirancang
                khusus.
            </p>

            <div class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 pt-1 text-xs font-semibold text-foreground shadow-xs">
                <x-lucide-clock class="size-3.5 text-primary" />
                <span>
                    Harga promo berlaku hingga <b>{{ $promoExpiry }}</b>
                </span>
            </div>
        </div>

        <div class="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            @forelse ($products as $product)
                <div class="flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition hover:-translate-y-1 hover:border-primary/50">
                    <div>
                        <div class="relative aspect-[4/3] overflow-hidden bg-black/5">
                            <img src="{{ $product['imageUrl'] }}" alt="{{ $product['name'] }}" class="h-full w-full object-cover transition duration-300 hover:scale-103">
                            <span class="absolute top-3 left-3 rounded-full border border-border/80 bg-card/95 px-3 py-1 text-xs font-semibold shadow-xs">
                                {{ $product['tag'] }}
                            </span>
                        </div>

                        <div class="space-y-3 p-5">
                            <div class="flex items-baseline justify-between gap-4">
                                <div>
                                    <h3 class="font-display text-lg font-bold text-foreground sm:text-xl">
                                        {{ $product['name'] }}
                                    </h3>
                                    <span class="text-[11px] text-muted-foreground">{{ $product['material'] }}</span>
                                </div>
                                <div class="shrink-0 text-right">
                                    <div class="font-display text-2xl font-bold text-primary">
                                        {{ \App\Support\Money::rupiah($product['price']) }}
                                    </div>
                                    <div class="text-xs text-muted-foreground line-through">
                                        {{ \App\Support\Money::rupiah($product['normalPrice']) }}
                                    </div>
                                </div>
                            </div>

                            <p class="text-xs leading-relaxed text-muted-foreground">{{ $product['desc'] }}</p>

                            <div class="space-y-1.5 border-t border-border pt-2.5 text-xs text-foreground/80">
                                @foreach ($product['features'] as $feature)
                                    <div class="flex items-center gap-2">
                                        <x-lucide-check class="size-3.5 shrink-0 text-accent" />
                                        <span>{{ $feature }}</span>
                                    </div>
                                @endforeach
                            </div>
                        </div>
                    </div>

                    <div class="p-5 pt-0">
                        <a href="{{ route('store', ['product' => $product['id']]) }}" class="flex w-full items-center justify-center gap-2 rounded-2xl bg-wood py-2.5 text-center text-xs font-bold text-primary-foreground shadow-xs transition hover:opacity-95">
                            <span>Pesan {{ $product['name'] }}</span>
                            <x-lucide-arrow-right class="size-4" />
                        </a>
                    </div>
                </div>
            @empty
                <p class="rounded-2xl border border-dashed border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground md:col-span-2">
                    Katalog produk belum tersedia.
                </p>
            @endforelse
        </div>
    </div>
</section>
