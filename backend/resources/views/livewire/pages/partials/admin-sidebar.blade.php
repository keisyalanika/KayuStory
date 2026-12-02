@php
    $modules = [
        ['id' => 'overview', 'label' => 'Dashboard Penjualan', 'icon' => 'bar-chart-3'],
        ['id' => 'orders', 'label' => 'Manajemen Pesanan', 'icon' => 'package'],
        ['id' => 'design', 'label' => 'Studio Desain Grafis', 'icon' => 'palette'],
        ['id' => 'production', 'label' => 'Workshop Produksi', 'icon' => 'hammer'],
        ['id' => 'shipping', 'label' => 'Pengiriman & Resi', 'icon' => 'truck'],
        ['id' => 'finance', 'label' => 'Laporan Keuangan', 'icon' => 'dollar-sign'],
    ];
@endphp

<aside class="hidden w-64 shrink-0 flex-col bg-sidebar p-5 text-sidebar-foreground md:flex">
    <a href="{{ route('home') }}" class="group flex flex-col gap-1.5" title="Kembali ke Beranda">
        <div class="inline-flex items-center justify-center rounded-xl border border-sidebar-border/40 bg-card/95 p-2 shadow-xs">
            <img src="/kayu-story-logo.png" alt="Kayu Story" class="h-8 w-auto object-contain transition group-hover:scale-105">
        </div>
        <div class="px-1 text-[10px] font-bold uppercase tracking-wider text-sidebar-primary">Sistem Manajemen Toko</div>
    </a>

    <nav class="mt-2.5 flex-1 space-y-1.5">
        @foreach ($modules as $module)
            <button
                type="button"
                wire:click="setModule('{{ $module['id'] }}')"
                class="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold transition {{ $activeModule === $module['id'] ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-xs' : 'text-sidebar-foreground/80 hover:bg-sidebar-accent' }}"
            >
                @switch($module['icon'])
                    @case('bar-chart-3')
                        <x-lucide-bar-chart-3 class="size-4" />
                        @break
                    @case('package')
                        <x-lucide-package class="size-4" />
                        @break
                    @case('palette')
                        <x-lucide-palette class="size-4" />
                        @break
                    @case('hammer')
                        <x-lucide-hammer class="size-4" />
                        @break
                    @case('truck')
                        <x-lucide-truck class="size-4" />
                        @break
                    @default
                        <x-lucide-dollar-sign class="size-4" />
                @endswitch
                <span>{{ $module['label'] }}</span>
            </button>
        @endforeach
    </nav>

    <div class="mt-auto space-y-3 border-t border-sidebar-border pt-4 text-xs">
        <div class="space-y-1.5 rounded-xl bg-sidebar-accent p-3 text-[11px]">
            <div class="flex items-center justify-between font-bold text-sidebar-primary">
                <span>Status Integrasi:</span>
                <span class="size-2 animate-pulse rounded-full bg-accent"></span>
            </div>
            <div class="flex items-center justify-between text-sidebar-foreground/80">
                <span>Google Sheets:</span>
                <span class="font-semibold text-accent">Tersinkron</span>
            </div>
            <div class="flex items-center justify-between text-sidebar-foreground/80">
                <span>Google Drive:</span>
                <span class="font-semibold text-accent">Aktif</span>
            </div>
        </div>

        <div class="flex items-center justify-between pt-1">
            <div class="flex flex-col">
                <span class="text-xs font-bold text-sidebar-foreground">{{ $currentUser['name'] ?? 'Admin Operasional' }}</span>
                <span class="text-[10px] text-sidebar-foreground/60">Staff Toko</span>
            </div>

            <button type="button" wire:click="logout" title="Keluar dari Panel Admin" class="flex size-8 items-center justify-center rounded-lg bg-sidebar-accent text-sidebar-foreground/80 transition hover:bg-destructive/20 hover:text-destructive">
                <x-lucide-log-out class="size-3.5" />
            </button>
        </div>
    </div>
</aside>
