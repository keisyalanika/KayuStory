@php
    $reviewDesignCount = $orders->filter(fn ($order) => in_array($order['status'] ?? '', ['Desain', 'Review Draft', 'Revisi Diminta'], true))->count();
    $productionCount = $orders->filter(fn ($order) => in_array($order['status'] ?? '', ['Desain Disetujui', 'Produksi', 'Packing'], true))->count();
    $shippedCount = $orders->where('status', 'Dikirim')->count();
    $doneCount = $orders->where('status', 'Diterima')->count();
    $pendingCount = $orders->where('status', 'Menunggu Bayar')->count();
@endphp

<div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
            <h1 class="flex items-center gap-2 font-display text-2xl font-bold">
                <x-lucide-package class="size-6 text-primary" />
                <span>Pesanan Saya</span>
                <span class="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-bold text-primary">{{ $orders->count() }} Total Pesanan</span>
            </h1>
            <p class="mt-0.5 text-xs text-muted-foreground">
                Lacak semua kado yang dipesan, review draft desain digital, pantau progress workshop, dan cek resi pengiriman.
            </p>
        </div>

        <button type="button" wire:click="startNewOrder" class="inline-flex items-center gap-1.5 rounded-full bg-wood px-5 py-2 text-xs font-bold text-primary-foreground shadow-xs transition hover:opacity-95">
            <x-lucide-shopping-bag class="size-3.5" />
            <span>+ Pesan Kado Baru</span>
        </button>
    </div>

    <div class="flex flex-wrap items-center gap-1.5 border-b border-border pb-3">
        @foreach ([
            ['id' => 'Semua', 'label' => 'Semua ('.$orders->count().')'],
            ['id' => 'Menunggu Bayar', 'label' => 'Menunggu Bayar ('.$pendingCount.')'],
            ['id' => 'Review & Desain', 'label' => 'Review & Desain ('.$reviewDesignCount.')'],
            ['id' => 'Produksi & Packing', 'label' => 'Produksi & Packing ('.$productionCount.')'],
            ['id' => 'Sedang Dikirim', 'label' => 'Sedang Dikirim ('.$shippedCount.')'],
            ['id' => 'Selesai', 'label' => 'Selesai ('.$doneCount.')'],
        ] as $tab)
            <button
                type="button"
                wire:click="setOrderFilterStatus('{{ $tab['id'] }}')"
                class="rounded-full px-3.5 py-1.5 text-xs font-bold transition {{ $orderFilterStatus === $tab['id'] ? 'bg-primary text-primary-foreground shadow-xs' : 'bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground' }}"
            >
                {{ $tab['label'] }}
            </button>
        @endforeach
    </div>

    <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3 shadow-xs">
        <div class="relative min-w-[240px] flex-1">
            <x-lucide-search class="absolute left-3.5 top-2.5 size-4 text-muted-foreground" />
            <input type="text" wire:model.live.debounce.300ms="orderSearch" placeholder="Cari kode pesanan (cth: {{ $config['defaultOrderId'] }}) atau nama produk..." class="input w-full py-1.5 pl-9 text-xs">
        </div>

        <div class="flex items-center gap-2">
            <span class="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                <x-lucide-arrow-up-down class="size-3.5" />
                <span>Urutkan:</span>
            </span>
            <select wire:model.live="orderSortBy" class="cursor-pointer rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground">
                <option value="terbaru">Pesanan Terbaru</option>
                <option value="terlama">Pesanan Terlama</option>
                <option value="progress">Status Alur Terdepan</option>
                <option value="harga-tinggi">Total Belanja Tertinggi</option>
                <option value="harga-rendah">Total Belanja Terendah</option>
            </select>
        </div>
    </div>

    @if ($filteredOrders->isEmpty())
        <div class="space-y-3 rounded-3xl border border-border bg-card p-12 text-center">
            <x-lucide-package class="mx-auto size-12 text-muted-foreground/40" />
            <h3 class="font-display text-lg font-bold">Tidak ada pesanan ditemukan</h3>
            <p class="mx-auto max-w-sm text-xs text-muted-foreground">
                {{ $orderSearch ? 'Tidak ada pesanan yang sesuai dengan kata kunci "'.$orderSearch.'".' : 'Belum ada pesanan pada kategori ini.' }}
            </p>
            <button type="button" wire:click="resetOrderFilters" class="rounded-full border border-border px-4 py-1.5 text-xs font-semibold hover:bg-muted">
                Reset Filter
            </button>
        </div>
    @else
        <div class="space-y-6">
            @foreach ($filteredOrders as $order)
                @include('livewire.pages.partials.store-order-card', ['order' => $order])
            @endforeach
        </div>
    @endif
</div>
