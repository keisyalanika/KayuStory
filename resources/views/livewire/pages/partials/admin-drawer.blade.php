@if ($selectedOrder)
    <div class="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs" wire:click="closeDrawer">
        <div class="h-full w-full max-w-lg overflow-y-auto bg-card p-6 shadow-soft" wire:click.stop>
            <div class="flex items-center justify-between border-b border-border pb-4">
                <div>
                    <h3 class="font-display text-xl font-bold">#{{ $selectedOrder['id'] }}</h3>
                    <span class="mt-1 inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold {{ \App\Support\StatusTone::classes($selectedOrder['status'] ?? '') }}">{{ $selectedOrder['status'] }}</span>
                </div>
                <button type="button" wire:click="closeDrawer" class="flex size-8 items-center justify-center rounded-full font-bold hover:bg-muted">✕</button>
            </div>

            <div class="mt-5 space-y-5 text-xs">
                <div class="overflow-hidden rounded-2xl border border-border">
                    <img src="{{ $selectedOrder['draftUrl'] ?? $selectedOrder['photoUrl'] ?? ($config['defaultPhotos'][0] ?? '') }}" alt="Pesanan" class="aspect-video w-full object-cover">
                </div>

                <div class="space-y-2 rounded-2xl border border-border bg-muted/20 p-3.5">
                    <div class="flex items-center justify-between">
                        <span class="text-[11px] font-bold uppercase text-muted-foreground">16 Foto Kenangan Pesanan:</span>
                        <span class="text-[10px] text-muted-foreground">{{ count($selectedOrder['photos'] ?? $config['defaultPhotos']) }} foto terunggah</span>
                    </div>
                    <div class="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                        @foreach (array_slice($selectedOrder['photos'] ?? $config['defaultPhotos'], 0, 16) as $index => $photo)
                            <div class="group relative aspect-square overflow-hidden rounded-lg border border-border bg-black">
                                <img src="{{ $photo }}" alt="Foto #{{ $index + 1 }}" class="h-full w-full object-cover transition group-hover:scale-105">
                                <span class="absolute left-0.5 top-0.5 flex size-3.5 items-center justify-center rounded bg-black/80 text-[7px] font-bold text-white">{{ $index + 1 }}</span>
                            </div>
                        @endforeach
                    </div>
                </div>

                <div class="space-y-2 rounded-2xl bg-muted/40 p-4">
                    <div class="flex justify-between"><span class="text-muted-foreground">Pelanggan:</span><span class="font-bold">{{ $selectedOrder['name'] }}</span></div>
                    <div class="flex justify-between"><span class="text-muted-foreground">WhatsApp:</span><span class="font-mono">{{ $selectedOrder['phone'] }}</span></div>
                    <div class="flex justify-between gap-4"><span class="text-muted-foreground">Alamat:</span><span class="max-w-[200px] text-right font-medium">{{ $selectedOrder['address'] }}</span></div>
                    <div class="flex justify-between"><span class="text-muted-foreground">Kado:</span><span class="font-semibold">{{ $selectedOrder['product'] }}</span></div>
                    <div class="flex justify-between"><span class="text-muted-foreground">Teks Ukiran:</span><span class="font-bold text-primary">"{{ $selectedOrder['customText'] }}"</span></div>
                    <div class="flex justify-between"><span class="text-muted-foreground">Total Tagihan:</span><span class="font-bold text-primary">{{ \App\Support\Money::rupiah($selectedOrder['total'] ?? 0) }}</span></div>
                </div>

                <div class="space-y-3 rounded-2xl border border-border bg-secondary/30 p-4">
                    <div class="flex items-center gap-1.5 text-sm font-bold">
                        <x-lucide-truck class="size-4 text-primary" /> Input / Perbarui Nomor Resi Kurir
                    </div>

                    <div class="flex gap-2">
                        <input wire:model="resiInput" placeholder="Cth: JNE88291038" class="input py-2 font-mono text-xs font-bold uppercase">
                        <button type="button" wire:click="saveResi" wire:loading.attr="disabled" class="whitespace-nowrap rounded-xl bg-wood px-4 py-2 text-xs font-bold text-primary-foreground shadow-xs disabled:opacity-60">Simpan Resi</button>
                    </div>
                    @error('resiInput')<span class="block text-[10px] font-semibold text-destructive">{{ $message }}</span>@enderror
                </div>

                <div>
                    <div class="mb-3 font-bold">Riwayat Log Pesanan</div>
                    <div class="relative ml-2 space-y-0 border-l-2 border-border">
                        @foreach ($selectedOrder['logs'] ?? [] as $log)
                            <div class="relative pb-3 pl-5 last:pb-0">
                                <span class="absolute -left-1.5 top-1 size-2.5 rounded-full bg-primary ring-2 ring-card"></span>
                                <div class="text-[11px] font-bold">{{ $log['time'] }}</div>
                                <p class="mt-0.5 text-muted-foreground">{{ $log['message'] }}</p>
                            </div>
                        @endforeach
                    </div>
                </div>
            </div>
        </div>
    </div>
@endif
