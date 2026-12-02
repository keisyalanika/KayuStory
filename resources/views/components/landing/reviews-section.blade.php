@props(['reviews'])

<section id="testimoni" class="space-y-8 border-t border-border bg-secondary/30 py-12 md:py-16">
    <div class="mx-auto max-w-6xl px-6">
        <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div class="space-y-1">
                <span class="text-xs font-bold uppercase tracking-wider text-primary">Ulasan Pembeli</span>
                <h2 class="font-display text-2xl font-bold tracking-tight sm:text-3xl">Kata Mereka yang Telah Memesan</h2>
            </div>

            <a href="{{ route('store') }}" class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted">
                Lihat Semua Ulasan di Toko →
            </a>
        </div>

        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            @foreach ($reviews->take(4) as $review)
                <div class="flex flex-col justify-between space-y-2.5 rounded-3xl border border-border bg-card p-5 shadow-soft">
                    <div class="space-y-2">
                        <div class="flex items-center gap-0.5">
                            @foreach (range(1, (int) $review['rating']) as $star)
                                <x-lucide-star class="size-3.5 fill-amber-400 text-amber-400" />
                            @endforeach
                        </div>
                        <div class="inline-block rounded-full border border-border/60 bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-primary">
                            {{ $review['productName'] }}
                        </div>
                        <p class="text-xs leading-relaxed text-foreground/80 italic">"{{ $review['comment'] }}"</p>
                    </div>

                    <div class="border-t border-border/60 pt-2.5">
                        <div class="text-xs font-bold text-foreground">{{ $review['userName'] }}</div>
                        <div class="text-[10px] text-muted-foreground">
                            {{ $review['date'] }} · Pembeli Terverifikasi
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>
