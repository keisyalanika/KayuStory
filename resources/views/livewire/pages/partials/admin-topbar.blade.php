@php
    $titles = [
        'overview' => 'Dashboard Penjualan & Alur Kerja',
        'orders' => 'Semua Pesanan Kado Kayu',
        'design' => 'Studio Desain Grafis (Draft & Revisi)',
        'production' => 'Workshop Produksi & Pengemasan',
        'shipping' => 'Pengiriman & Ekspedisi Kurir',
        'finance' => 'Laporan Keuangan & Arus Kas',
    ];
    $mobileModules = [
        ['id' => 'overview', 'label' => 'Dashboard'],
        ['id' => 'orders', 'label' => 'Pesanan'],
        ['id' => 'design', 'label' => 'Desain'],
        ['id' => 'production', 'label' => 'Produksi'],
        ['id' => 'shipping', 'label' => 'Pengiriman'],
        ['id' => 'finance', 'label' => 'Keuangan'],
    ];
@endphp

<header class="flex items-center justify-between border-b border-border bg-card px-6 py-4">
    <div>
        <h1 class="font-display text-xl font-bold">{{ $titles[$activeModule] ?? 'Dashboard' }}</h1>
        <p class="mt-0.5 text-xs text-muted-foreground">Portal operasional internal Kayu Story Gift</p>
    </div>

    <div class="flex items-center gap-3">
        <button
            type="button"
            wire:click="reloadData"
            wire:confirm="Reset semua data pesanan dan ulasan ke data demo? Tindakan ini akan menghapus perubahan saat ini."
            class="hidden items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:bg-muted sm:inline-flex"
        >
            <x-lucide-rotate-ccw class="size-3" /> Muat Ulang Data
        </button>
    </div>
</header>

<div class="flex gap-2 overflow-x-auto border-b border-border bg-card px-4 py-2 md:hidden">
    @foreach ($mobileModules as $module)
        <button
            type="button"
            wire:click="setModule('{{ $module['id'] }}')"
            class="whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold {{ $activeModule === $module['id'] ? 'bg-wood text-primary-foreground' : 'bg-muted text-muted-foreground' }}"
        >
            {{ $module['label'] }}
        </button>
    @endforeach
</div>
