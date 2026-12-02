@php
    $productionOrders = $orders->filter(fn ($order) => in_array($order['status'] ?? '', ['Desain Disetujui', 'Produksi', 'Packing'], true));
@endphp

<div class="space-y-6">
    <div>
        <h3 class="font-display text-base font-bold">Workshop Produksi &amp; Pengemasan</h3>
        <p class="mt-0.5 text-xs text-muted-foreground">Pesanan yang telah disetujui desainnya oleh pelanggan, siap dipotong, diukir laser, dan dikemas.</p>
    </div>

    <div class="space-y-4">
        @forelse ($productionOrders as $order)
            <div class="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft md:flex-row md:items-center">
                <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="font-display text-base font-bold">#{{ $order['id'] }}</span>
                        <span class="rounded-full border px-2.5 py-0.5 text-[10px] font-bold {{ \App\Support\StatusTone::classes($order['status'] ?? '') }}">{{ $order['status'] }}</span>
                        @if (! empty($order['card']))
                            <span class="rounded bg-secondary px-2 py-0.5 text-[10px] font-bold text-primary">💌 Ada Kartu Ucapan</span>
                        @endif
                    </div>
                    <div class="text-xs font-semibold">{{ $order['name'] }} · {{ $order['product'] }} ({{ $order['moment'] }})</div>
                    <div class="text-xs text-muted-foreground">Alamat Kirim: {{ $order['address'] }} ({{ $order['courier'] }})</div>
                    @if (! empty($order['card']) && ! empty($order['cardMsg']))
                        <div class="text-[11px] italic text-primary">Ucapan: "{{ $order['cardMsg'] }}"</div>
                    @endif
                </div>

                <div class="flex flex-wrap items-center gap-2">
                    @if (($order['status'] ?? '') === 'Desain Disetujui')
                        <button type="button" wire:click="startProduction('{{ $order['id'] }}')" class="rounded-xl bg-wood px-4 py-2 text-xs font-bold text-primary-foreground shadow-xs">Mulai Ukir Laser Kayu</button>
                    @elseif (($order['status'] ?? '') === 'Produksi')
                        <button type="button" wire:click="finishProduction('{{ $order['id'] }}')" class="rounded-xl bg-orange-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-orange-700">Produksi Selesai → Packing</button>
                    @else
                        <button type="button" wire:click="goToShipping('{{ $order['id'] }}')" class="rounded-xl bg-accent px-4 py-2 text-xs font-bold text-accent-foreground shadow-xs">Siap Kirim &amp; Input Resi →</button>
                    @endif
                </div>
            </div>
        @empty
            <div class="rounded-2xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
                Belum ada pesanan di workshop produksi.
            </div>
        @endforelse
    </div>
</div>
