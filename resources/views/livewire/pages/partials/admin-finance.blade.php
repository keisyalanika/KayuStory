<div class="space-y-6">
    <div>
        <h3 class="font-display text-base font-bold">Laporan Keuangan &amp; Mutasi</h3>
        <p class="mt-0.5 text-xs text-muted-foreground">Rekap omset penjualan, biaya bahan baku, ongkir ekspedisi, dan laba bersih.</p>
    </div>

    <div class="grid gap-4 sm:grid-cols-3">
        <div class="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div class="text-xs font-bold uppercase text-muted-foreground">Total Pemasukan (Omset)</div>
            <div class="mt-1 font-display text-2xl font-bold text-accent">+{{ \App\Support\Money::rupiah($totalOmset) }}</div>
            <div class="mt-0.5 text-[11px] text-muted-foreground">{{ $paidOrders->count() }} transaksi pembayaran lunas</div>
        </div>

        <div class="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div class="text-xs font-bold uppercase text-muted-foreground">Biaya Bahan Baku &amp; Ongkir</div>
            <div class="mt-1 font-display text-2xl font-bold text-destructive">-{{ \App\Support\Money::rupiah($totalHppKayu + $totalOngkir) }}</div>
            <div class="mt-0.5 text-[11px] text-muted-foreground">Kayu pinus solid, laser &amp; kurir</div>
        </div>

        <div class="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div class="text-xs font-bold uppercase text-muted-foreground">Laba Bersih Real-time</div>
            <div class="mt-1 font-display text-2xl font-bold text-primary">{{ \App\Support\Money::rupiah($labaBersih) }}</div>
            <div class="mt-0.5 text-[11px] text-muted-foreground">Tersinkron otomatis ke Google Sheets</div>
        </div>
    </div>
</div>
