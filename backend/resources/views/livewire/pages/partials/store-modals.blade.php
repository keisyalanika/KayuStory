@if ($proofOrder)
    <div class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-xs" wire:click="closeProof">
        <div class="w-full max-w-2xl space-y-5 rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-7" wire:click.stop>
            <div class="flex items-center justify-between border-b border-border pb-3">
                <div>
                    <span class="text-[10px] font-bold uppercase text-muted-foreground">Draft Ukiran Digital #{{ $proofOrder['id'] }}</span>
                    <h3 class="font-display text-xl font-bold">Review Pratinjau Desain Ukiran Kayu</h3>
                </div>
                <button type="button" wire:click="closeProof" class="flex size-7 items-center justify-center rounded-full font-bold hover:bg-muted">✕</button>
            </div>

            <div class="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-border bg-black shadow-soft">
                <img src="{{ $proofOrder['draftUrl'] ?? $proofOrder['photoUrl'] ?? '/spinning-box-pine-premium.jpg' }}" alt="Draft Desain" class="h-full w-full object-cover">
                <div class="absolute bottom-3 left-3 rounded-lg bg-card/90 px-3 py-1 text-xs font-bold shadow-xs">{{ $proofOrder['product'] }} · Mockup Ukir Laser Presisi</div>
            </div>

            <div class="space-y-1.5 rounded-2xl bg-muted/30 p-4 text-xs">
                <div class="flex justify-between">
                    <span class="text-muted-foreground">Teks Grafir Ukiran:</span>
                    <span class="font-bold text-primary">"{{ $proofOrder['customText'] }}"</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-muted-foreground">Model Box:</span>
                    <span class="font-semibold">{{ $proofOrder['product'] }}</span>
                </div>
                @if (! empty($proofOrder['variantColor']))
                    <div class="flex justify-between">
                        <span class="text-muted-foreground">Pilihan Warna:</span>
                        <span class="font-semibold">{{ $proofOrder['variantColor'] }}</span>
                    </div>
                @endif
            </div>

            <div class="space-y-3 border-t border-border pt-2">
                <div class="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                    <b>Perhatian Pembeli:</b> Silakan periksa ejaan kata dan posisi nama sebelum kado mulai dipotong dan diukir laser di workshop Kayu Story.
                </div>

                <div class="grid gap-3 sm:grid-cols-2">
                    <button type="button" wire:click="approveDraft('{{ $proofOrder['id'] }}')" class="rounded-2xl bg-accent p-3.5 text-center text-xs font-bold text-accent-foreground shadow-xs transition hover:opacity-95">
                        ✓ Setujui Desain &amp; Mulai Produksi
                    </button>
                    <button type="button" wire:click="$toggle('showRevisionModal')" class="rounded-2xl border border-border bg-card p-3.5 text-center text-xs font-bold transition hover:bg-muted">
                        Minta Perubahan / Revisi
                    </button>
                </div>

                @if ($showRevisionModal)
                    <div class="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-soft">
                        <label class="block text-xs font-bold">Tuliskan catatan revisi untuk tim desainer:</label>
                        <textarea wire:model="revisionNote" placeholder="Cth: Tolong ukuran font diperbesar sedikit, posisi nama dibuat rata tengah." class="input min-h-20 text-xs"></textarea>
                        @error('revisionNote')<span class="block text-[10px] font-semibold text-destructive">{{ $message }}</span>@enderror
                        <div class="flex justify-end gap-2">
                            <button type="button" wire:click="$set('showRevisionModal', false)" class="rounded-full border border-border px-4 py-1.5 text-xs font-semibold">Batal</button>
                            <button type="button" wire:click="submitRevision" wire:loading.attr="disabled" class="rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground disabled:opacity-40">Kirim Revisi ke Desainer</button>
                        </div>
                    </div>
                @endif
            </div>
        </div>
    </div>
@endif

@if ($payOrder)
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs" wire:click="closePayment">
        <div class="w-full max-w-md space-y-5 rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-7" wire:click.stop>
            <div class="flex items-center justify-between border-b border-border pb-3">
                <div>
                    <span class="text-[10px] font-bold uppercase text-muted-foreground">Tagihan Pesanan #{{ $payOrder['id'] }}</span>
                    <h3 class="font-display text-lg font-bold">Pembayaran {{ $payOrder['paymentMethod'] ?? $config['paymentMethods'][0] ?? '-' }}</h3>
                </div>
                <button type="button" wire:click="closePayment" class="flex size-7 items-center justify-center rounded-full font-bold hover:bg-muted">✕</button>
            </div>

            <div class="space-y-3 rounded-2xl border border-border bg-muted/20 p-5 text-center">
                <div class="mx-auto flex size-36 items-center justify-center rounded-2xl bg-white p-2 shadow-sm ring-1 ring-border">
                    <div class="grid size-30 grid-cols-8 gap-0.5">
                        @foreach (range(0, 63) as $i)
                            <span class="rounded-xs {{ ($i * 13 + 7) % 3 === 0 || ($i >= 0 && $i < 3) || ($i >= 5 && $i < 8) ? 'bg-black' : 'bg-transparent' }}"></span>
                        @endforeach
                    </div>
                </div>
                <div>
                    <div class="font-display text-2xl font-bold text-primary">{{ \App\Support\Money::rupiah($payOrder['total'] ?? 0) }}</div>
                    <p class="mt-0.5 text-xs text-muted-foreground">
                        {{ str_contains($payOrder['paymentMethod'] ?? '', 'QRIS') ? 'Pindai kode QRIS menggunakan e-wallet atau mobile banking apa saja' : 'Transfer ke Virtual Account '.($payOrder['paymentMethod'] ?? '').': 8809 1142 9901 2831' }}
                    </p>
                </div>
            </div>

            <button type="button" wire:click="confirmPayment('{{ $payOrder['id'] }}')" wire:loading.attr="disabled" class="flex w-full items-center justify-center gap-2 rounded-2xl bg-accent py-3.5 text-xs font-bold text-accent-foreground shadow-soft transition hover:opacity-95 disabled:opacity-60">
                <x-lucide-check class="size-4" />
                <span>Saya Sudah Membayar (Verifikasi Instan)</span>
            </button>
        </div>
    </div>
@endif

@if ($zoomPhotoUrl)
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs" wire:click="closeZoom">
        <div class="relative w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-2xl" wire:click.stop>
            <button type="button" wire:click="closeZoom" class="absolute right-4 top-4 z-10 flex size-8 items-center justify-center rounded-full bg-black/60 font-bold text-white hover:bg-black/90">✕</button>
            <img src="{{ $zoomPhotoUrl }}" alt="Perbesar Foto" class="h-auto max-h-[75vh] w-full rounded-2xl object-cover">
            <div class="p-3 text-center text-xs text-muted-foreground">Foto Kenangan yang Dirakit di dalam Spinning Box</div>
        </div>
    </div>
@endif

@if ($showReviewModal)
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs" wire:click="closeReview">
        <div class="w-full max-w-md space-y-5 rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-7" wire:click.stop>
            <div class="flex items-center justify-between border-b border-border pb-3">
                <div>
                    <h3 class="font-display text-lg font-bold">Tulis Ulasan Produk</h3>
                    <p class="text-xs text-muted-foreground">Bagikan kepuasanmu terhadap hasil kado Kayu Story</p>
                </div>
                <button type="button" wire:click="closeReview" class="flex size-7 items-center justify-center rounded-full font-bold hover:bg-muted">✕</button>
            </div>

            <form wire:submit="createReview" class="space-y-4">
                <div>
                    <label class="mb-1 block text-xs font-bold uppercase text-muted-foreground">Produk yang Diulas:</label>
                    <select wire:model="reviewProduct" class="input text-xs font-semibold">
                        @foreach ($products as $product)
                            <option value="{{ $product['name'] }}">{{ $product['name'] }}</option>
                        @endforeach
                    </select>
                </div>

                <div>
                    <label class="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">Beri Rating Bintang:</label>
                    <div class="flex items-center gap-2">
                        @foreach (range(1, 5) as $star)
                            <button type="button" wire:click="$set('reviewRating', {{ $star }})" class="p-1 transition hover:scale-110">
                                <x-lucide-star class="size-6 transition {{ $star <= $reviewRating ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-muted-foreground/30' }}" />
                            </button>
                        @endforeach
                        <span class="ml-2 text-xs font-bold text-primary">
                            {{ $reviewRating === 5 ? 'Sangat Puas! (5/5)' : ($reviewRating === 4 ? 'Bagus (4/5)' : 'Cukup (3/5)') }}
                        </span>
                    </div>
                </div>

                <div>
                    <label class="mb-1 block text-xs font-bold uppercase text-muted-foreground">Ceritakan Pengalamanmu:</label>
                    <textarea wire:model="reviewComment" required placeholder="Ceritakan tentang kualitas kayu, hasil ukiran laser, lampu LED, atau respon orang yang menerima kado ini..." class="input min-h-24 text-xs"></textarea>
                    @error('reviewComment')<span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>@enderror
                </div>

                <div class="flex justify-end gap-2 border-t border-border pt-2">
                    <button type="button" wire:click="closeReview" class="rounded-full border border-border px-4 py-2 text-xs font-semibold">Batal</button>
                    <button type="submit" wire:loading.attr="disabled" class="rounded-full bg-wood px-6 py-2 text-xs font-bold text-primary-foreground shadow-soft disabled:opacity-40">Kirim Ulasan Saya</button>
                </div>
            </form>
        </div>
    </div>
@endif

@if ($showLineupModal)
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs" wire:click="closeLineup">
        <div class="w-full max-w-3xl space-y-4 rounded-3xl border border-border bg-card p-6 shadow-2xl" wire:click.stop>
            <div class="flex items-center justify-between border-b border-border pb-3">
                <div>
                    <h3 class="font-display text-lg font-bold">Perbandingan 4 Varian Warna Spinning Box</h3>
                    <p class="text-xs text-muted-foreground">Foto asli studio: Pine Wood, Brown Oak, Frosty White Oak, Walnut Supreme</p>
                </div>
                <button type="button" wire:click="closeLineup" class="flex size-7 items-center justify-center rounded-full font-bold hover:bg-muted">✕</button>
            </div>

            <div class="overflow-hidden rounded-2xl border border-border">
                <img src="/spinning-box-lineup.jpg" alt="Perbandingan 4 Varian Warna Spinning Box" class="h-auto w-full object-contain">
            </div>

            <div class="grid grid-cols-2 gap-2 text-center text-xs sm:grid-cols-4">
                <div class="rounded-xl bg-muted p-2.5"><div class="font-bold text-primary">Pine Wood</div><div class="text-[10px] text-muted-foreground">100% Kayu Pinus Solid</div></div>
                <div class="rounded-xl bg-muted p-2.5"><div class="font-bold">Brown Oak</div><div class="text-[10px] text-muted-foreground">Serat Kayu Cokelat</div></div>
                <div class="rounded-xl bg-muted p-2.5"><div class="font-bold">Frosty White Oak</div><div class="text-[10px] text-muted-foreground">Putih Abu Minimalis</div></div>
                <div class="rounded-xl bg-muted p-2.5"><div class="font-bold">Walnut Supreme</div><div class="text-[10px] text-muted-foreground">Hitam Espresso Mewah</div></div>
            </div>
        </div>
    </div>
@endif
