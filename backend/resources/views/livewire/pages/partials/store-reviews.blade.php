<div class="space-y-8">
    <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
            <h1 class="font-display text-2xl font-bold">Ulasan &amp; Testimoni Pembeli</h1>
            <p class="mt-0.5 text-xs text-muted-foreground">Lihat pengalaman nyata pelanggan sebelum memesan kado kayu kustom.</p>
        </div>

        <button type="button" wire:click="openNewReview" class="inline-flex items-center gap-1.5 rounded-full bg-wood px-5 py-2 text-xs font-bold text-primary-foreground shadow-xs hover:opacity-95">
            <x-lucide-star class="size-3.5 fill-amber-300 text-amber-300" />
            <span>+ Tulis Ulasan Pembeli</span>
        </button>
    </div>

    <div class="grid items-center gap-6 rounded-3xl border border-border bg-card p-6 shadow-soft sm:grid-cols-3">
        <div class="space-y-1 text-center sm:text-left">
            <div class="font-display text-5xl font-bold text-primary">5.0</div>
            <div class="flex items-center justify-center gap-0.5 sm:justify-start">
                @foreach (range(1, 5) as $star)
                    <x-lucide-star class="size-4 fill-amber-400 text-amber-400" />
                @endforeach
            </div>
            <div class="text-xs text-muted-foreground">Berdasarkan {{ $reviews->count() }} ulasan terverifikasi</div>
        </div>

        <div class="space-y-2 border-t border-border pt-4 text-xs sm:col-span-2 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <div class="flex items-center gap-1.5 font-bold text-foreground">
                <x-lucide-shield-check class="size-4 text-accent" /> 100% Pembeli Puas dengan Hasil Ukir
            </div>
            <p class="leading-relaxed text-muted-foreground">
                Semua kado dikerjakan dengan bahan kayu solid alami, dilengkapi lampu LED warm aesthetic, dan dikemas aman dengan bubble wrap tebal.
            </p>
        </div>
    </div>

    <div class="flex flex-wrap items-center gap-2">
        <span class="text-xs font-semibold text-muted-foreground">Filter Produk:</span>
        @foreach (['Semua', 'Spinning Box Premium', 'Spinning Box Lite'] as $category)
            <button
                type="button"
                wire:click="setReviewFilter('{{ $category }}')"
                class="rounded-full px-3.5 py-1 text-xs font-semibold transition {{ $reviewFilter === $category ? 'bg-wood text-primary-foreground shadow-xs' : 'bg-muted text-muted-foreground hover:bg-secondary' }}"
            >
                {{ $category }}
            </button>
        @endforeach
    </div>

    @php
        $filteredReviews = $reviews->filter(fn (array $review): bool => $reviewFilter === 'Semua' || ($review['productName'] ?? '') === $reviewFilter);
    @endphp

    <div class="grid gap-6 md:grid-cols-2">
        @forelse ($filteredReviews as $review)
            <div class="flex flex-col justify-between space-y-4 rounded-3xl border border-border bg-card p-6 shadow-soft">
                    <div class="space-y-3">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-2.5">
                                <span class="flex size-9 items-center justify-center rounded-full bg-secondary text-xs font-bold text-primary">{{ mb_substr($review['userName'] ?? 'P', 0, 1) }}</span>
                                <div>
                                    <div class="text-xs font-bold">{{ $review['userName'] }}</div>
                                    <div class="flex items-center gap-1 text-[10px] font-semibold text-accent">
                                        <x-lucide-check-circle-2 class="size-3" /> Pembeli Terverifikasi
                                    </div>
                                </div>
                            </div>

                            <div class="space-y-1 text-right">
                                <div class="flex items-center justify-end gap-0.5">
                                    @foreach (range(1, (int) $review['rating']) as $star)
                                        <x-lucide-star class="size-3.5 fill-amber-400 text-amber-400" />
                                    @endforeach
                                </div>
                                <span class="text-[10px] text-muted-foreground">{{ $review['date'] }}</span>
                            </div>
                        </div>

                        <div class="inline-block rounded-md bg-secondary/60 px-2.5 py-0.5 text-[10px] font-bold text-primary">Produk: {{ $review['productName'] }}</div>
                        <p class="text-xs leading-relaxed text-foreground/85 italic">"{{ $review['comment'] }}"</p>
                    </div>

                    @if (! empty($review['photoUrl']))
                        <div class="border-t border-border/60 pt-2">
                            <div class="flex items-center gap-3">
                                <div class="size-16 shrink-0 overflow-hidden rounded-xl border border-border bg-black/5">
                                    <img src="{{ $review['photoUrl'] }}" alt="Foto Ulasan" class="h-full w-full object-cover">
                                </div>
                                <span class="text-[11px] text-muted-foreground">Foto asli kado yang diterima pembeli</span>
                            </div>
                        </div>
                    @endif
                </div>
        @empty
            <div class="rounded-3xl border border-border bg-card p-12 text-center text-sm text-muted-foreground md:col-span-2">
                Belum ada ulasan. Jadilah pembeli pertama yang membagikan pengalaman.
            </div>
        @endforelse
    </div>
</div>
