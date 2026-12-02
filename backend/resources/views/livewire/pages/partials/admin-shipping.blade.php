@php
    $shippingOrders = $orders->filter(fn ($order) => in_array($order['status'] ?? '', ['Packing', 'Dikirim', 'Diterima'], true));
@endphp

<div class="space-y-6">
    <div>
        <h3 class="font-display text-base font-bold">Pengiriman &amp; Resi Ekspedisi</h3>
        <p class="mt-0.5 text-xs text-muted-foreground">Input nomor resi kurir (JNE / J&amp;T / SiCepat) untuk paket yang telah diserahkan ke kurir.</p>
    </div>

    <div class="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-soft">
        <div class="overflow-x-auto text-xs">
            <table class="w-full text-left">
                <thead class="bg-muted text-[11px] font-semibold uppercase text-muted-foreground">
                    <tr>
                        <th class="p-3">Kode</th>
                        <th class="p-3">Penerima &amp; Alamat</th>
                        <th class="p-3">Kurir</th>
                        <th class="p-3">Status</th>
                        <th class="p-3">Nomor Resi</th>
                        <th class="p-3 text-right">Kelola Resi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-border">
                    @forelse ($shippingOrders as $order)
                        <tr class="transition hover:bg-muted/40">
                            <td class="p-3 font-bold">{{ $order['id'] }}</td>
                            <td class="p-3">
                                <div class="font-semibold">{{ $order['name'] }}</div>
                                <div class="max-w-[200px] truncate text-[11px] text-muted-foreground">{{ $order['address'] }}</div>
                            </td>
                            <td class="p-3 font-semibold">{{ $order['courier'] }}</td>
                            <td class="p-3">
                                <span class="rounded-full border px-2.5 py-0.5 text-[10px] font-bold {{ \App\Support\StatusTone::classes($order['status'] ?? '') }}">{{ $order['status'] }}</span>
                            </td>
                            <td class="p-3 font-mono">
                                @if (! empty($order['resi']))
                                    <span class="font-bold text-accent">{{ $order['resi'] }}</span>
                                @else
                                    <span class="text-[11px] font-semibold text-rose-600">Perlu Input Resi</span>
                                @endif
                            </td>
                            <td class="p-3 text-right">
                                <button type="button" wire:click="openDrawer('{{ $order['id'] }}')" class="rounded-lg bg-wood px-3 py-1 text-xs font-bold text-primary-foreground shadow-xs">
                                    {{ ! empty($order['resi']) ? 'Ubah Resi' : 'Input Resi' }}
                                </button>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="6" class="p-8 text-center text-muted-foreground">Belum ada paket yang siap dikirim.</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>
</div>
