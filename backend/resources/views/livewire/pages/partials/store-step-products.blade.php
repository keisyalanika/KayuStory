@php
    $isPremium = $totals['isPremium'];
@endphp

<div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-xs text-amber-950 dark:text-amber-200">
        <div class="flex items-center gap-2.5">
            <span class="flex size-7 items-center justify-center rounded-xl bg-amber-500/20 font-bold text-amber-700 dark:text-amber-300">
                <x-lucide-clock class="size-4" />
            </span>
            <div>
                <span class="font-bold">Periode Promo Spesial:</span>
                <span>Harga promo berlaku hingga <b>{{ $config['promoExpiry'] }}</b></span>
            </div>
        </div>
        <div class="flex items-center gap-2">
            <span class="rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-200">
                Diskon Langsung Rp30.000
            </span>
        </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
            <div class="mb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Langkah 1 dari 4: Konfigurasi Produk
            </div>
            <h2 class="font-display text-2xl font-bold">1. Pilih Jenis Spinning Box</h2>
            <p class="mt-0.5 text-xs text-muted-foreground">
                Tersedia 2 varian: Spinning Box Premium (Kayu Solid) dan Spinning Box Lite (3 Pilihan Warna).
            </p>
        </div>

        <div class="flex items-center gap-2">
            <a href="https://www.instagram.com/reel/DXesKOaE-Gl/?utm_source=ig_web_copy_link" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted">
                <x-lucide-instagram class="size-3.5 text-pink-500" />
                <span>Video Reel Produk ↗</span>
            </a>

            <button type="button" wire:click="openLineup" class="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold transition hover:bg-muted">
                <x-lucide-zoom-in class="size-3.5 text-primary" />
                <span>Lihat 4 Warna</span>
            </button>
        </div>
    </div>

    <div class="grid gap-6 sm:grid-cols-2">
        @foreach ($products as $product)
            @php
                $isSelected = $selectedProduct['id'] === $product['id'];
            @endphp
            <div
                wire:click="selectProduct({{ $product['id'] }})"
                class="flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border-2 p-5 transition {{ $isSelected ? 'border-primary bg-primary/5 shadow-md ring-2 ring-primary/20' : 'border-border bg-card hover:border-primary/40' }}"
            >
                <div>
                    <div class="relative mb-4 aspect-square overflow-hidden rounded-2xl border border-border/40 bg-stone-100">
                        <img src="{{ $product['imageUrl'] }}" alt="{{ $product['name'] }}" loading="lazy" class="h-full w-full object-cover object-center transition duration-500 hover:scale-102">
                        <div class="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-border/40 bg-card/95 px-3 py-1 text-xs font-bold shadow-xs backdrop-blur-sm">
                            <span class="size-1.5 rounded-full bg-primary"></span>
                            <span>{{ $product['tag'] }}</span>
                        </div>
                        @if ((int) $product['id'] === 2 && $isSelected)
                            <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-border/60 bg-card/95 px-3 py-1.5 text-xs shadow-xs backdrop-blur-md">
                                <span class="text-[11px] font-semibold text-muted-foreground">Warna Terpilih:</span>
                                <span class="flex items-center gap-1.5 font-bold text-foreground">
                                    @php
                                        $currentColor = collect($product['colors'] ?? [])->firstWhere('id', $selectedColor);
                                    @endphp
                                    <span class="size-3 rounded-full border border-black/20" style="background-color: {{ $currentColor['hex'] ?? '#7A593B' }}"></span>
                                    <span>{{ $selectedColor }}</span>
                                </span>
                            </div>
                        @endif
                    </div>

                    <div class="space-y-1">
                        <h3 class="font-display text-lg font-bold">{{ $product['name'] }}</h3>
                        <div class="flex items-baseline gap-2">
                            <span class="font-display text-xl font-bold text-primary">{{ \App\Support\Money::rupiah($product['price']) }}</span>
                            <span class="text-xs text-destructive line-through">{{ \App\Support\Money::rupiah($product['normalPrice']) }}</span>
                        </div>
                        <p class="pt-1 text-xs text-muted-foreground">{{ $product['desc'] }}</p>
                    </div>

                    @if (! empty($product['colors']))
                        <div class="mt-4 border-t border-border pt-3.5">
                            <div class="mb-2 flex items-center justify-between">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Pilihan Warna Box</span>
                                <span class="text-xs font-semibold text-foreground">{{ $selectedColor }}</span>
                            </div>
                            <div class="grid grid-cols-3 gap-2">
                                @foreach ($product['colors'] as $color)
                                    @php
                                        $isCurrentActive = $selectedColor === ($color['id'] ?? '');
                                    @endphp
                                    <button
                                        type="button"
                                        wire:click.stop="selectProductColor({{ $product['id'] }}, '{{ $color['id'] }}')"
                                        class="group flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 text-left transition {{ $isCurrentActive && $isSelected ? 'border-primary bg-primary/10 shadow-xs ring-1 ring-primary' : 'border-border/80 bg-background/60 hover:border-foreground/20 hover:bg-muted/70' }}"
                                    >
                                        <div class="relative flex items-center justify-center">
                                            <span class="size-6 rounded-full border border-black/15 shadow-inner transition group-hover:scale-105" style="background-color: {{ $color['hex'] ?? '#7A593B' }}"></span>
                                            @if ($isCurrentActive && $isSelected)
                                                <x-lucide-check class="absolute size-3 stroke-[3] {{ in_array($color['hex'] ?? '', ['#EFECE6', '#FFFFFF'], true) ? 'text-stone-900' : 'text-white' }}" />
                                            @endif
                                        </div>
                                        <div class="w-full text-center">
                                            <span class="block truncate text-[11px] font-bold leading-tight text-foreground">{{ $color['name'] ?? $color['id'] }}</span>
                                            <span class="block truncate text-[10px] text-muted-foreground">{{ $color['tone'] ?? '' }}</span>
                                        </div>
                                    </button>
                                @endforeach
                            </div>
                        </div>
                    @endif

                    <div class="mt-4 space-y-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
                        @foreach ($product['features'] as $feature)
                            <div class="flex items-center gap-1.5">
                                <x-lucide-check class="size-3.5 shrink-0 text-accent" />
                                <span>{{ $feature }}</span>
                            </div>
                        @endforeach
                    </div>
                </div>

                <div class="mt-5 border-t border-border pt-3">
                    <span class="flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-center text-xs font-bold transition {{ $isSelected ? 'bg-wood text-primary-foreground shadow-xs' : 'border border-border text-foreground hover:bg-muted' }}">
                        @if ($isSelected)
                            <x-lucide-check class="size-3.5" />
                            <span>Model Dipilih</span>
                        @else
                            <span>Pilih Model Ini</span>
                        @endif
                    </span>
                </div>
            </div>
        @endforeach
    </div>

    <div class="space-y-3 border-t border-border pt-4">
        <div>
            <div class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <x-lucide-clock class="size-3.5 text-primary" />
                <span>2. Pilih Waktu Pengerjaan</span>
            </div>
            <p class="mt-0.5 text-[11px] text-muted-foreground">
                Tentukan estimasi durasi proses pengerjaan kado box kayu di workshop
            </p>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            @foreach ($config['productionSpeeds'] as $option)
                @php
                    $isExpress = $option['id'] === 'express';
                @endphp
                <button
                    type="button"
                    wire:click="setProductionSpeed('{{ $option['id'] }}')"
                    class="flex items-start justify-between rounded-2xl border-2 p-4 text-left transition {{ $productionSpeed === $option['id'] ? 'border-primary bg-primary/5 shadow-xs ring-1 ring-primary/30' : 'border-border bg-card hover:border-primary/40' }}"
                >
                    <div class="space-y-1">
                        <div class="flex items-center gap-1.5 text-xs font-bold {{ $isExpress ? 'text-primary' : '' }}">
                            @if ($isExpress)
                                <x-lucide-zap class="size-3.5 fill-primary" />
                            @endif
                            <span>{{ $option['label'] }}</span>
                            @if ($productionSpeed === $option['id'])
                                <x-lucide-check class="size-3.5 text-primary" />
                            @endif
                        </div>
                        <p class="text-[11px] leading-relaxed text-muted-foreground">
                            {{ $isExpress ? 'Prioritas antrean workshop kilat untuk pesanan mendesak / mepet hari H' : 'Pengerjaan standar teliti, cocok untuk kado yang dipersiapkan jauh hari' }}
                        </p>
                    </div>
                    <span class="{{ $isExpress ? 'ml-3 shrink-0 rounded-md bg-secondary px-2 py-1 text-xs font-bold text-primary' : 'ml-3 shrink-0 text-xs font-bold text-foreground' }}">
                        {{ $option['cost'] === 0 ? 'Gratis (+Rp0)' : \App\Support\Money::rupiah($option['cost']) }}
                    </span>
                </button>
            @endforeach
        </div>
    </div>

    <div class="space-y-3 border-t border-border pt-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
                <div class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <x-lucide-check class="size-3.5 text-primary" />
                    <span>3. Grafir/Ukir Tulisan di Spinning Box (Khusus Premium)</span>
                </div>
                <p class="mt-0.5 text-[11px] text-muted-foreground">
                    Ukir nama, tanggal spesial, atau ucapan di atas tutup box kayu solid
                </p>
            </div>
            @if ($isPremium)
                <span class="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-primary">100% Kayu Pinus Solid</span>
            @endif
        </div>

        @if ($isPremium)
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                @foreach ($config['grafirOptions'] as $option)
                    @php
                        $isGrafir = $option['id'] !== 'tanpa';
                    @endphp
                    <button
                        type="button"
                        wire:click="setGrafirOption('{{ $option['id'] }}')"
                        class="flex items-start justify-between rounded-2xl border-2 p-4 text-left transition {{ $grafirOption === $option['id'] ? 'border-primary bg-primary/5 shadow-xs ring-1 ring-primary/30' : 'border-border bg-card hover:border-primary/40' }}"
                    >
                        <div class="space-y-1">
                            <div class="flex items-center gap-1.5 text-xs font-bold {{ $isGrafir && $grafirOption === $option['id'] ? 'text-primary' : 'text-foreground' }}">
                                <span>{{ $option['label'] }}</span>
                                @if ($grafirOption === $option['id'])
                                    <x-lucide-check class="size-3.5 text-primary" />
                                @endif
                            </div>
                            <p class="text-[11px] leading-relaxed text-muted-foreground">
                                {{ $isGrafir ? 'Ukir laser kustom teks di tutup box (dapat review draft desain sebelum dipotong)' : 'Permukaan tutup kayu tampil alami & bersih minimalis tanpa ukiran teks' }}
                            </p>
                        </div>
                        <span class="{{ $option['cost'] > 0 ? 'ml-3 shrink-0 rounded-md bg-secondary px-2 py-1 text-xs font-bold text-primary' : 'ml-3 shrink-0 text-xs font-bold text-foreground' }}">
                            {{ $option['cost'] === 0 ? '+Rp0' : \App\Support\Money::rupiah($option['cost']) }}
                        </span>
                    </button>
                @endforeach
            </div>
        @else
            <div class="flex items-center gap-3 rounded-2xl border border-dashed border-border bg-muted/30 p-4 text-xs text-muted-foreground">
                <x-lucide-alert-circle class="size-4 shrink-0 text-muted-foreground" />
                <div>
                    <b>Catatan Grafir:</b> Ukir laser tulisan hanya tersedia khusus untuk
                    <b>Spinning Box Premium</b> (100% Kayu Pinus Solid). Spinning Box Lite hadir dengan 3
                    corak warna permukaan kayu estetik polos minimalis.
                </div>
            </div>
        @endif
    </div>

    <div class="border-t border-border pt-4">
        <div class="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase text-muted-foreground">
            <x-lucide-heart class="size-3.5 text-primary" />
            <span>4. Pilihan Momen Kado:</span>
        </div>
        <div class="flex flex-wrap gap-2">
            @foreach ($config['moments'] as $moment)
                <button
                    type="button"
                    wire:click="selectMoment('{{ $moment }}')"
                    class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition {{ $selectedMoment === $moment ? 'bg-wood text-primary-foreground shadow-xs' : 'bg-muted text-muted-foreground hover:bg-secondary' }}"
                >
                    {{ $moment }}
                </button>
            @endforeach
        </div>
    </div>
</div>
