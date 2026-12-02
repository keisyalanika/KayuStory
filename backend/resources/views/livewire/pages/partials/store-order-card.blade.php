@php
    $status = $order['status'] ?? '';
    $isDelivered = $status === 'Diterima';
    $isShipped = $status === 'Dikirim';
    $isProofing = in_array($status, ['Review Draft', 'Revisi Diminta'], true);
    $isPendingPay = $status === 'Menunggu Bayar';
    $isLogsOpen = $expandedLogs[$order['id']] ?? false;
    $photos = ! empty($order['photos']) ? $order['photos'] : $config['defaultPhotos'];

    $pipeline = [
        ['label' => 'Bayar', 'done' => ! in_array($status, ['Menunggu Bayar', 'Kedaluwarsa'], true)],
        ['label' => 'Draft Desain', 'done' => in_array($status, ['Review Draft', 'Revisi Diminta', 'Desain Disetujui', 'Produksi', 'Packing', 'Dikirim', 'Diterima'], true)],
        ['label' => 'Desain Disetujui', 'done' => in_array($status, ['Desain Disetujui', 'Produksi', 'Packing', 'Dikirim', 'Diterima'], true)],
        ['label' => 'Workshop Produksi', 'done' => in_array($status, ['Produksi', 'Packing', 'Dikirim', 'Diterima'], true)],
        ['label' => 'Dikirim Kurir', 'done' => in_array($status, ['Dikirim', 'Diterima'], true)],
        ['label' => 'Diterima', 'done' => $isDelivered],
    ];

    $statusColors = [
        'Menunggu Bayar' => 'bg-amber-100 text-amber-900 border-amber-300',
        'Lunas' => 'bg-blue-100 text-blue-900 border-blue-300',
        'Desain' => 'bg-purple-100 text-purple-900 border-purple-300',
        'Review Draft' => 'bg-indigo-100 text-indigo-900 border-indigo-300 ring-2 ring-indigo-400/30 animate-pulse',
        'Revisi Diminta' => 'bg-rose-100 text-rose-900 border-rose-300',
        'Desain Disetujui' => 'bg-emerald-100 text-emerald-900 border-emerald-300',
        'Produksi' => 'bg-amber-100 text-amber-950 border-amber-400',
        'Packing' => 'bg-orange-100 text-orange-950 border-orange-300',
        'Dikirim' => 'bg-cyan-100 text-cyan-900 border-cyan-300',
        'Diterima' => 'bg-emerald-600 text-white border-emerald-700 shadow-xs',
    ];
@endphp

<div class="overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition hover:border-primary/40">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/20 px-6 py-4">
        <div class="flex flex-wrap items-center gap-3">
            <span class="font-mono text-base font-bold text-foreground">#{{ $order['id'] }}</span>
            <span class="flex items-center gap-1 text-xs text-muted-foreground">
                <x-lucide-calendar class="size-3.5" /> {{ $order['date'] }}
            </span>
            <span class="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-primary">{{ $order['moment'] }}</span>
        </div>

        <div class="flex items-center gap-3">
            <span class="rounded-full border px-3 py-1 text-xs font-bold {{ $statusColors[$status] ?? 'bg-secondary text-primary' }}">{{ $status }}</span>
            <span class="font-display text-base font-bold text-primary">{{ \App\Support\Money::rupiah($order['total'] ?? 0) }}</span>
        </div>
    </div>

    <div class="border-b border-border bg-secondary/10 px-6 py-4">
        <div class="mb-2 flex items-center justify-between">
            <span class="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Progress Tahapan Pesanan:</span>
            <span class="text-[11px] font-semibold text-primary">Status Terkini: <b>{{ $status }}</b></span>
        </div>

        <div class="grid grid-cols-6 gap-1.5 sm:gap-2">
            @foreach ($pipeline as $step)
                <div class="space-y-1 text-center">
                    <div class="h-2 rounded-full transition {{ $step['done'] ? 'bg-accent' : 'bg-muted' }}"></div>
                    <div class="hidden truncate text-[10px] font-semibold text-muted-foreground sm:block">{{ $step['label'] }}</div>
                </div>
            @endforeach
        </div>
    </div>

    <div class="space-y-6 p-6">
        <div class="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div class="space-y-4">
                <div class="flex items-start gap-4">
                    <div class="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-border bg-black/5">
                        <img src="{{ $order['photoUrl'] ?? '/spinning-box-pine-premium.jpg' }}" alt="{{ $order['product'] }}" class="h-full w-full object-cover">
                        @if (! empty($order['variantColor']))
                            <span class="absolute bottom-1 left-1 right-1 truncate rounded bg-black/75 px-1 py-0.2 text-center text-[8px] font-bold text-white">{{ $order['variantColor'] }}</span>
                        @endif
                    </div>

                    <div class="flex-1 space-y-1">
                        <h3 class="font-display text-base font-bold text-foreground">{{ $order['product'] }}</h3>
                        @if (! empty($order['variantColor']))
                            <div class="text-xs text-muted-foreground">Varian Warna: <b>{{ $order['variantColor'] }}</b></div>
                        @endif
                        <div class="text-xs text-muted-foreground">Metode Bayar: <b>{{ $order['paymentMethod'] ?? '' }}</b></div>
                        <div class="flex flex-wrap items-center gap-1.5 pt-1">
                            <span class="rounded-full px-2 py-0.5 text-[10px] font-bold {{ ! empty($order['productionSpeedCost']) ? 'bg-amber-500/15 text-amber-700' : 'bg-muted text-muted-foreground' }}">{{ $order['productionSpeed'] ?? '' }}</span>
                            <span class="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">{{ $order['grafirOption'] ?? (! empty($order['customText']) ? 'Tambah Grafir' : 'Tanpa Grafir') }}</span>
                        </div>
                        <div class="pt-0.5 text-xs font-bold text-primary">
                            Rincian: {{ \App\Support\Money::rupiah($order['price'] ?? 0) }}
                            @if (! empty($order['productionSpeedCost']))
                                + Express {{ \App\Support\Money::rupiah($order['productionSpeedCost']) }}
                            @endif
                            @if (! empty($order['grafirCost']))
                                + Grafir {{ \App\Support\Money::rupiah($order['grafirCost']) }}
                            @endif
                            @if (! empty($order['card']))
                                + Kartu Rp10.000
                            @endif
                            + Ongkir {{ \App\Support\Money::rupiah($order['ongkir'] ?? 0) }}
                        </div>
                    </div>
                </div>

                <div class="space-y-1 rounded-2xl border border-border bg-muted/30 p-3.5">
                    <div class="flex items-center justify-between text-[10px] font-bold uppercase text-muted-foreground">
                        <span>Teks Ukiran Laser di Tutup Box:</span>
                        <span>{{ $order['grafirOption'] ?? 'Grafir Kayu' }}</span>
                    </div>
                    <div class="font-display text-sm font-bold text-primary">"{{ $order['customText'] }}"</div>
                </div>

                @if (! empty($order['card']))
                    <div class="space-y-1 rounded-2xl border border-border bg-muted/30 p-3.5">
                        <div class="flex items-center justify-between text-[10px] font-bold uppercase text-muted-foreground">
                            <span>Kartu Ucapan Wax Seal:</span>
                            <span class="font-bold text-accent">✓ Disertakan</span>
                        </div>
                        <div class="text-xs italic text-foreground/80">"{{ $order['cardMsg'] ?? 'Pesan ucapan kado spesial' }}"</div>
                    </div>
                @endif
            </div>

            <div class="space-y-4">
                <div class="space-y-2 rounded-2xl border border-border bg-card p-3.5">
                    <div class="flex items-center justify-between">
                        <span class="text-[11px] font-bold uppercase text-muted-foreground">16 Foto Kenangan dalam Spinning Box:</span>
                        <span class="text-[10px] text-muted-foreground">Klik foto untuk perbesar</span>
                    </div>

                    <div class="grid grid-cols-4 gap-2 sm:grid-cols-8">
                        @foreach (array_slice($photos, 0, 16) as $photoIndex => $photo)
                            <button type="button" wire:click="openZoom('{{ $photo }}')" class="group relative aspect-square overflow-hidden rounded-xl border border-border bg-black transition hover:border-primary" title="Klik untuk perbesar Foto #{{ $photoIndex + 1 }}">
                                <img src="{{ $photo }}" alt="Foto #{{ $photoIndex + 1 }}" class="h-full w-full object-cover transition group-hover:scale-105">
                                <div class="absolute left-1 top-1 flex size-4 items-center justify-center rounded-full bg-black/80 text-[8px] font-bold text-white">{{ $photoIndex + 1 }}</div>
                                <div class="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition group-hover:opacity-100">
                                    <x-lucide-eye class="size-3.5" />
                                </div>
                            </button>
                        @endforeach
                    </div>
                </div>

                <div class="space-y-2 rounded-2xl border border-border bg-muted/30 p-3.5 text-xs">
                    <div class="flex items-center justify-between">
                        <span class="text-[11px] font-bold uppercase text-muted-foreground">Alamat Pengiriman &amp; Kurir:</span>
                        <span class="font-bold text-primary">{{ $order['courier'] }}</span>
                    </div>

                    <div class="space-y-1">
                        <div class="font-bold text-foreground">{{ $order['name'] }} ({{ $order['phone'] }})</div>
                        <div class="leading-relaxed text-muted-foreground">{{ $order['street'] ?? $order['address'] }}</div>
                        @if (! empty($order['subdistrict']) && ! empty($order['district']))
                            <div class="text-muted-foreground">Kel. {{ $order['subdistrict'] }}, Kec. {{ $order['district'] }}, {{ $order['city'] }}, {{ $order['province'] }} {{ $order['postalCode'] }}</div>
                        @endif
                    </div>

                    <div class="rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-950">
                        <div class="mb-0.5 flex items-center gap-1.5 font-bold">
                            <x-lucide-map-pin class="size-3.5 text-amber-600" />
                            <span>Patokan Kurir:</span>
                        </div>
                        <div class="text-[11px] font-semibold">{{ $order['benchmark'] ?? 'Pagar hitam kayu, seberang Indomaret Lowokwaru' }}</div>
                        @if (! empty($order['courierNote']))
                            <div class="mt-1 text-[10px] text-amber-800/80">Catatan: {{ $order['courierNote'] }}</div>
                        @endif
                    </div>

                    <div class="flex items-center justify-between border-t border-border pt-1">
                        <span class="text-muted-foreground">Nomor Resi:</span>
                        <span class="font-mono font-bold text-primary">{{ $order['resi'] ?? 'Sedang disiapkan workshop' }}</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
            <button type="button" wire:click="toggleOrderLog('{{ $order['id'] }}')" class="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold transition hover:bg-muted">
                <x-lucide-file-text class="size-3.5 text-primary" />
                <span>Riwayat Log Alur ({{ count($order['logs'] ?? []) }})</span>
                @if ($isLogsOpen)
                    <x-lucide-chevron-up class="size-3.5" />
                @else
                    <x-lucide-chevron-down class="size-3.5" />
                @endif
            </button>

            <div class="flex flex-wrap items-center gap-2">
                @if ($isProofing)
                    <button type="button" wire:click="openProof('{{ $order['id'] }}')" class="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-soft transition hover:bg-indigo-700">
                        <x-lucide-eye class="size-3.5" />
                        <span>Review Draft Desain Digital</span>
                    </button>
                @endif

                @if ($isPendingPay)
                    <button type="button" wire:click="openPayment('{{ $order['id'] }}')" class="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2 text-xs font-bold text-accent-foreground shadow-soft transition hover:opacity-95">
                        <x-lucide-credit-card class="size-3.5" />
                        <span>Bayar Sekarang ({{ \App\Support\Money::rupiah($order['total'] ?? 0) }})</span>
                    </button>
                @endif

                @if ($isShipped)
                    <button type="button" wire:click="markReceived('{{ $order['id'] }}')" class="inline-flex items-center gap-1.5 rounded-full bg-wood px-5 py-2 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95">
                        <x-lucide-check-check class="size-3.5" />
                        <span>Konfirmasi Paket Diterima</span>
                    </button>
                @endif

                @if ($isDelivered)
                    <button type="button" wire:click="openReview('{{ $order['id'] }}', '{{ addslashes($order['product']) }}')" class="inline-flex items-center gap-1.5 rounded-full bg-wood px-5 py-2 text-xs font-bold text-primary-foreground shadow-xs transition hover:opacity-95">
                        <x-lucide-star class="size-3.5 fill-amber-300 text-amber-300" />
                        <span>Beri Ulasan Produk Ini ⭐</span>
                    </button>
                @endif
            </div>
        </div>

        @if ($isLogsOpen)
            <div class="space-y-3 rounded-2xl border border-border bg-muted/20 p-4">
                <div class="text-xs font-bold text-foreground">Log Alur Proses Bisnis (#{{ $order['id'] }})</div>
                <div class="relative ml-2 space-y-0 border-l-2 border-border text-xs">
                    @foreach ($order['logs'] ?? [] as $log)
                        <div class="relative pb-3 pl-5 last:pb-0">
                            <span class="absolute -left-1.5 top-1 size-2.5 rounded-full bg-primary ring-2 ring-card"></span>
                            <div class="flex items-center gap-2">
                                <span class="font-bold text-foreground">{{ $log['time'] }}</span>
                                <span class="rounded bg-secondary px-1.5 py-0.2 text-[9px] font-bold text-primary">{{ $log['lane'] }}</span>
                            </div>
                            <p class="mt-0.5 leading-relaxed text-muted-foreground">{{ $log['message'] }}</p>
                        </div>
                    @endforeach
                </div>
            </div>
        @endif
    </div>
</div>
