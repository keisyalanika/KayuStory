<div class="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-soft">
    <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
            <h3 class="font-display text-base font-bold">Semua Pesanan Masuk</h3>
            <p class="text-xs text-muted-foreground">Data transaksi otomatis tersinkron ke Google Sheets &amp; folder Drive</p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
            <div class="relative">
                <x-lucide-search class="absolute left-3 top-2.5 size-3.5 text-muted-foreground" />
                <input wire:model.live.debounce.300ms="searchQuery" placeholder="Cari kode atau nama..." class="input w-48 py-1.5 pl-8 text-xs">
            </div>

            <select wire:model.live="statusFilter" class="rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold">
                <option value="Semua">Semua Status ({{ $orders->count() }})</option>
                @foreach ($config['statuses'] as $status)
                    <option value="{{ $status }}">{{ $status }} ({{ $orders->where('status', $status)->count() }})</option>
                @endforeach
            </select>
        </div>
    </div>

    <div class="overflow-x-auto text-xs">
        <table class="w-full text-left">
            <thead class="bg-muted text-[11px] font-semibold uppercase text-muted-foreground">
                <tr>
                    <th class="p-3">Kode KSG</th>
                    <th class="p-3">Pelanggan</th>
                    <th class="p-3">Kado &amp; Teks Ukiran</th>
                    <th class="p-3">Total Biaya</th>
                    <th class="p-3">Status</th>
                    <th class="p-3">No. Resi</th>
                    <th class="p-3 text-right">Aksi</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-border">
                @forelse ($filteredOrders as $order)
                    <tr class="transition hover:bg-muted/40">
                        <td class="p-3 font-bold">{{ $order['id'] }}</td>
                        <td class="p-3">
                            <div class="font-semibold">{{ $order['name'] }}</div>
                            <div class="text-[11px] text-muted-foreground">{{ $order['phone'] }}</div>
                        </td>
                        <td class="p-3">
                            <div class="flex items-center gap-1.5 font-semibold">
                                <span>{{ $order['product'] }}</span>
                                @if (! empty($order['productionSpeedCost']))
                                    <span class="rounded bg-amber-500/20 px-1.5 py-0.2 text-[9px] font-bold text-amber-700">⚡ Express</span>
                                @endif
                            </div>
                            <div class="max-w-[180px] truncate text-[11px] text-primary">{{ $order['customText'] ?: ($order['grafirOption'] ?? 'Tanpa Grafir') }}</div>
                        </td>
                        <td class="p-3 font-semibold">{{ \App\Support\Money::rupiah($order['total'] ?? 0) }}</td>
                        <td class="p-3">
                            <span class="rounded-full border px-2.5 py-0.5 text-[10px] font-bold {{ \App\Support\StatusTone::classes($order['status'] ?? '') }}">{{ $order['status'] }}</span>
                        </td>
                        <td class="p-3 font-mono">
                            @if (! empty($order['resi']))
                                <span class="font-bold text-accent">{{ $order['resi'] }}</span>
                            @else
                                <span class="text-[11px] text-muted-foreground">Belum terbit</span>
                            @endif
                        </td>
                        <td class="p-3 text-right">
                            <button type="button" wire:click="openDrawer('{{ $order['id'] }}')" class="rounded-lg bg-secondary px-3 py-1 font-semibold text-primary hover:bg-muted">Detail →</button>
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="7" class="p-8 text-center text-muted-foreground">Tidak ada pesanan yang cocok dengan filter.</td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
