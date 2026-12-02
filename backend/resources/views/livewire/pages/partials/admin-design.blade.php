@php
    $designOrders = $orders->filter(fn ($order) => in_array($order['status'] ?? '', ['Lunas', 'Desain', 'Review Draft', 'Revisi Diminta'], true));
@endphp

<div class="space-y-6">
    <div>
        <h3 class="font-display text-base font-bold">Studio Desain Grafis</h3>
        <p class="mt-0.5 text-xs text-muted-foreground">Pesanan lunas yang membutuhkan pembuatan mockup ukiran laser dan persetujuan pelanggan.</p>
    </div>

    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        @forelse ($designOrders as $order)
            <div class="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                <div>
                    <div class="relative aspect-video bg-black/5">
                        <img src="{{ $order['draftUrl'] ?? $order['photoUrl'] ?? ($config['defaultPhotos'][0] ?? '') }}" alt="Foto" class="h-full w-full object-cover">
                        <span class="absolute left-3 top-3 rounded-full border px-2.5 py-0.5 text-[10px] font-bold {{ \App\Support\StatusTone::classes($order['status'] ?? '') }}">{{ $order['status'] }}</span>
                    </div>

                    <div class="space-y-2 p-4">
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-bold">#{{ $order['id'] }}</span>
                            <span class="text-[11px] text-muted-foreground">{{ $order['date'] }}</span>
                        </div>
                        <div class="text-xs font-semibold">{{ $order['name'] }} · {{ $order['product'] }}</div>
                        <div class="text-xs font-bold text-primary">Teks: "{{ $order['customText'] }}"</div>
                        <div class="text-[11px] text-muted-foreground">📁 File Google Drive: {{ $order['driveFolder'] ?? '-' }}</div>

                        @if (! empty($order['revisionNotes']))
                            <div class="mt-2 rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-[11px] text-rose-900">
                                <b>Catatan Revisi Pelanggan:</b> "{{ collect($order['revisionNotes'])->last() }}"
                            </div>
                        @endif
                    </div>
                </div>

                <div class="space-y-2 border-t border-border/60 p-4 pt-0">
                    @if (($order['status'] ?? '') === 'Lunas')
                        <button type="button" wire:click="startDesign('{{ $order['id'] }}')" class="w-full rounded-xl bg-purple-600 py-2 text-xs font-bold text-white shadow-xs hover:bg-purple-700">Mulai Buat Draft Desain</button>
                    @elseif (($order['status'] ?? '') === 'Desain')
                        <button type="button" wire:click="uploadDraft('{{ $order['id'] }}')" class="w-full rounded-xl bg-wood py-2 text-xs font-bold text-primary-foreground shadow-xs">Unggah Draft ke Pelanggan →</button>
                    @elseif (($order['status'] ?? '') === 'Revisi Diminta')
                        <button type="button" wire:click="resendRevision('{{ $order['id'] }}')" class="w-full rounded-xl bg-rose-600 py-2 text-xs font-bold text-white shadow-xs hover:bg-rose-700">Kirim Ulang Hasil Revisi →</button>
                    @else
                        <div class="rounded-lg bg-muted p-2 text-center text-[11px] text-muted-foreground">Menunggu persetujuan pelanggan di portal...</div>
                    @endif
                </div>
            </div>
        @empty
            <div class="rounded-2xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground md:col-span-2 lg:col-span-3">
                Belum ada pesanan yang masuk ke studio desain.
            </div>
        @endforelse
    </div>
</div>
