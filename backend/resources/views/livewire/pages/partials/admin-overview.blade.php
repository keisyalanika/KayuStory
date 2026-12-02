<div class="space-y-6">
    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div class="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div class="text-xs font-bold uppercase text-muted-foreground">Total Pesanan</div>
            <div class="mt-1 font-display text-2xl font-bold">{{ $orders->count() }}</div>
            <div class="mt-0.5 text-[11px] text-muted-foreground">{{ $orders->where('status', 'Menunggu Bayar')->count() }} menunggu bayar</div>
        </div>

        <div class="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div class="text-xs font-bold uppercase text-muted-foreground">Total Omset Penjualan</div>
            <div class="mt-1 font-display text-2xl font-bold text-primary">{{ \App\Support\Money::rupiah($totalOmset) }}</div>
            <div class="mt-0.5 text-[11px] text-muted-foreground">Tersinkron ke Google Sheets</div>
        </div>

        <div class="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div class="text-xs font-bold uppercase text-muted-foreground">Antrean Desain Grafis</div>
            <div class="mt-1 font-display text-2xl font-bold text-purple-700">{{ $orders->filter(fn ($o) => in_array($o['status'] ?? '', ['Lunas', 'Desain', 'Revisi Diminta'], true))->count() }}</div>
            <div class="mt-0.5 text-[11px] text-muted-foreground">Perlu upload / revisi draft</div>
        </div>

        <div class="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div class="text-xs font-bold uppercase text-muted-foreground">Antrean Workshop Produksi</div>
            <div class="mt-1 font-display text-2xl font-bold text-amber-700">{{ $orders->filter(fn ($o) => in_array($o['status'] ?? '', ['Desain Disetujui', 'Produksi', 'Packing'], true))->count() }}</div>
            <div class="mt-0.5 text-[11px] text-muted-foreground">Siap ukir laser &amp; packing</div>
        </div>
    </div>

    <div class="rounded-3xl border border-border bg-card p-6 shadow-soft">
        <h3 class="font-display text-base font-bold">Status Alur Pemesanan Aktif</h3>
        <p class="mt-0.5 text-xs text-muted-foreground">Klik status untuk membuka daftar pesanan terkait:</p>

        <div class="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            @foreach ($config['statuses'] as $status)
                <button type="button" wire:click="setStatusFilter('{{ $status }}')" class="flex items-center justify-between rounded-xl border border-border bg-secondary/30 p-3 text-left transition hover:bg-secondary">
                    <span class="text-xs font-bold text-foreground">{{ $status }}</span>
                    <span class="flex size-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{{ $orders->where('status', $status)->count() }}</span>
                </button>
            @endforeach
        </div>
    </div>
</div>
