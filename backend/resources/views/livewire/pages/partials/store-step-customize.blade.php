@php
    $isPremium = $totals['isPremium'];
    $speed = $totals['speed'];
    $uploadedCount = count($photoUploads);
@endphp

<div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
            <h2 class="font-display text-2xl font-bold">Kustomisasi Tulisan &amp; 16 Foto</h2>
            <p class="mt-0.5 text-xs text-muted-foreground">
                Spinning box memuat 16 foto kenangan yang akan dicetak presisi dan dirakit berputar di dalam box.
            </p>
        </div>
        <div class="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-secondary px-3.5 py-1 text-xs font-semibold text-primary">
            <x-lucide-check class="size-3.5 text-accent" />
            {{ $uploadedCount > 0 ? $uploadedCount.'/16 Foto Baru Dipilih' : '16/16 Slot Foto Terisi' }}
        </div>
    </div>

    <div class="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div class="space-y-6">
            <div class="space-y-4 rounded-3xl border border-border bg-card p-5 shadow-soft">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                    <div>
                        <label class="block text-xs font-bold uppercase tracking-wider text-foreground">Unggah 16 Foto Kenangan</label>
                        <span class="text-[11px] text-muted-foreground">Pilih 16 foto sekaligus dari galeri.</span>
                    </div>

                    <label class="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-wood px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-xs transition hover:opacity-95">
                        <x-lucide-upload class="size-3.5" />
                        <span wire:loading.remove wire:target="photoUploads">Pilih 16 Foto Sekaligus</span>
                        <span wire:loading wire:target="photoUploads">Mengunggah...</span>
                        <input type="file" wire:model="photoUploads" multiple accept="image/*" class="hidden">
                    </label>
                </div>

                @error('photoUploads.*')
                    <div class="rounded-xl bg-destructive/10 p-3 text-xs font-semibold text-destructive">{{ $message }}</div>
                @enderror

                <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    @foreach ($previewPhotos as $idx => $photo)
                        <div
                            wire:click="setPreviewIndex({{ $idx }})"
                            class="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border-2 transition {{ $activePreviewIndex === $idx ? 'scale-[1.02] border-primary shadow-md ring-2 ring-primary/30' : 'border-border hover:border-primary/50' }}"
                        >
                            <img src="{{ $photo }}" alt="Foto {{ $idx + 1 }}" class="h-full w-full object-cover">
                            <div class="absolute left-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-black/80 text-[10px] font-bold text-white shadow-xs">
                                {{ $idx + 1 }}
                            </div>
                            @if ($idx === 0)
                                <span class="absolute bottom-1 left-1 right-1 truncate rounded bg-black/75 px-1 py-0.5 text-center text-[8px] font-bold text-white">Foto Depan</span>
                            @endif
                            @if ($idx < $uploadedCount)
                                <button
                                    type="button"
                                    wire:click.stop="removePhoto({{ $idx }})"
                                    class="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white shadow-xs hover:bg-rose-700"
                                    title="Hapus foto"
                                >✕</button>
                            @endif
                        </div>
                    @endforeach
                </div>

                <div class="flex items-center gap-2 rounded-2xl bg-muted/40 p-3 text-[11px] text-muted-foreground">
                    <x-lucide-rotate-ccw class="size-3.5 shrink-0 text-primary" />
                    <span>
                        <b>Urutan Foto:</b> Foto #1 adalah foto depan. Putar tuas box untuk melihat foto #2
                        hingga #16 berputar secara berurutan.
                    </span>
                </div>
            </div>

            @if ($isPremium)
                <div class="space-y-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
                    <div class="flex cursor-pointer items-start gap-3">
                        <button
                            type="button"
                            wire:click="setGrafirOption('{{ $grafirOption === 'grafir' ? 'tanpa' : 'grafir' }}')"
                            class="mt-0.5 flex size-4 items-center justify-center rounded border border-input bg-background accent-primary"
                            role="checkbox"
                            aria-checked="{{ $grafirOption === 'grafir' ? 'true' : 'false' }}"
                        >
                            @if ($grafirOption === 'grafir')
                                <x-lucide-check class="size-3 text-primary" />
                            @endif
                        </button>
                        <div class="flex-1">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <span class="text-xs font-bold uppercase tracking-wider text-foreground">Teks Ukiran Grafir Laser</span>
                                <span class="rounded bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">{{ \App\Support\Money::rupiah($totals['grafirCost']) }}</span>
                            </div>
                            <p class="text-[11px] text-muted-foreground">
                                Centang jika ingin menambahkan ukiran laser. Jika tidak dicentang, box dibuat polos tanpa biaya tambahan.
                            </p>
                        </div>
                    </div>

                    @if ($grafirOption === 'grafir')
                        <div class="flex items-center justify-end">
                            <span class="text-[11px] text-muted-foreground">{{ mb_strlen($customText) }}/35 Karakter</span>
                        </div>
                        <input type="text" wire:model.live.debounce.400ms="customText" maxlength="35" placeholder="Cth: us ♡ thank you, 2025" class="input text-sm">
                        <p class="text-[11px] text-muted-foreground">
                            Teks akan diukir laser presisi di atas tutup kayu solid. Anda dapat me-review draft ukirannya sebelum box mulai dipotong.
                        </p>
                    @else
                        <p class="rounded-xl bg-muted/40 px-3 py-2 text-[11px] text-muted-foreground">
                            Tanpa grafir: tutup box dibuat polos alami (+Rp0).
                        </p>
                    @endif
                </div>
            @else
                <div class="space-y-2 rounded-3xl border border-dashed border-border bg-muted/30 p-5 shadow-soft">
                    <div class="flex items-center gap-2">
                        <x-lucide-check-circle-2 class="size-4 text-accent" />
                        <span class="text-xs font-bold uppercase tracking-wider text-foreground">Spinning Box Lite (Estetik Polos)</span>
                    </div>
                    <p class="text-xs leading-relaxed text-muted-foreground">
                        Tutup box akan dibuat polos alami tanpa ukiran teks. Anda dapat langsung memeriksa dan mengatur 16 foto kenangan yang akan berputar di dalam box.
                    </p>
                </div>
            @endif

            <div class="space-y-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
                <label class="flex cursor-pointer items-center gap-3">
                    <input type="checkbox" wire:model.live="includeCard" class="size-4 rounded accent-primary">
                    <div class="flex-1">
                        <span class="text-xs font-bold">Kartu Ucapan Berstempel Lilin Wax</span>
                        <span class="ml-2 rounded bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">+Rp10.000</span>
                        <p class="text-[11px] text-muted-foreground">Kertas linen tebal dengan amplop segel lilin wax stempel eksklusif Kayu Story</p>
                    </div>
                </label>

                @if ($includeCard)
                    <textarea wire:model.live.debounce.500ms="cardMsg" placeholder="Tuliskan isi pesan ucapan kado di sini..." class="input min-h-20 text-xs"></textarea>
                @endif
            </div>
        </div>

        <div class="space-y-4">
            <div class="space-y-3 rounded-3xl border border-border bg-card p-5 shadow-soft lg:sticky lg:top-24">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold uppercase text-muted-foreground">Pratinjau Foto #{{ $activePreviewIndex + 1 }}</span>
                    <span class="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">{{ $selectedProduct['name'] }}</span>
                </div>

                <div class="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-border bg-black shadow-soft">
                    <img src="{{ $previewPhotos[$activePreviewIndex] ?? '/spinning-box-pine-premium.jpg' }}" alt="Pratinjau" class="h-full w-full object-cover">
                    <div class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/25 to-transparent p-5 text-white">
                        <span class="text-xs font-semibold uppercase tracking-wider text-amber-300">{{ $selectedMoment }} · Foto #{{ $activePreviewIndex + 1 }}</span>
                        <div class="mt-1 font-display text-xl font-bold">
                            @if ($isPremium && $totals['grafirCost'] > 0)
                                "{{ $customText ?: 'Teks Ukiran Kamu' }}"
                            @else
                                {{ $config['grafirOptions'][0]['label'] ?? '' }}
                            @endif
                        </div>
                        <div class="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] opacity-90">
                            <span>{{ $selectedProduct['name'] }}</span>
                            <span>·</span>
                            <span class="{{ ($speed['cost'] ?? 0) > 0 ? 'font-bold text-amber-300' : '' }}">{{ $speed['label'] ?? '' }}</span>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-8 gap-1.5 pt-1">
                    @foreach ($previewPhotos as $idx => $photo)
                        <button
                            type="button"
                            wire:click="setPreviewIndex({{ $idx }})"
                            class="flex size-7 items-center justify-center rounded-lg text-[10px] font-bold transition {{ $activePreviewIndex === $idx ? 'bg-wood font-black text-primary-foreground shadow-xs ring-2 ring-wood/40' : 'bg-muted text-muted-foreground hover:bg-secondary' }}"
                        >{{ $idx + 1 }}</button>
                    @endforeach
                </div>
            </div>
        </div>
    </div>
</div>
