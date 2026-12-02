@php
    $speed = $totals['speed'];
    $grafir = $totals['grafir'];
    $courier = $totals['courier'];
    $isPremium = $totals['isPremium'];
@endphp

<aside class="space-y-6">
    <div class="rounded-3xl border border-border bg-card p-6 shadow-soft lg:sticky lg:top-24">
        <h3 class="font-display text-base font-bold">Ringkasan Kado</h3>
        <div class="mt-4 space-y-2.5 border-t border-border pt-4 text-xs">
            <div class="flex justify-between">
                <span class="text-muted-foreground">Model:</span>
                <span class="font-semibold">{{ $selectedProduct['name'] ?? '-' }}</span>
            </div>
            @if (! empty($selectedProduct['colors']))
                <div class="flex justify-between">
                    <span class="text-muted-foreground">Warna:</span>
                    <span class="font-semibold">{{ $selectedColor }}</span>
                </div>
            @endif
            <div class="flex justify-between">
                <span class="text-muted-foreground">Momen:</span>
                <span class="font-semibold">{{ $selectedMoment }}</span>
            </div>
            <div class="flex justify-between">
                <span class="text-muted-foreground">Pengerjaan:</span>
                <span class="font-semibold {{ $totals['speedCost'] > 0 ? 'text-primary' : '' }}">{{ $speed['label'] ?? '' }}</span>
            </div>
            <div class="flex justify-between">
                <span class="text-muted-foreground">Opsi Grafir:</span>
                <span class="font-semibold">{{ $isPremium ? ($grafir['label'] ?? '') : 'Tanpa Grafir (Lite)' }}</span>
            </div>
            @if ($isPremium && $totals['grafirCost'] > 0)
                <div class="flex justify-between">
                    <span class="text-muted-foreground">Teks Grafir:</span>
                    <span class="max-w-[130px] truncate font-semibold">"{{ $customText }}"</span>
                </div>
            @endif
            <div class="flex justify-between border-t border-border/60 pt-1">
                <span class="text-muted-foreground">Harga Promo Box:</span>
                <span class="font-semibold">{{ \App\Support\Money::rupiah($totals['subtotal']) }}</span>
            </div>
            @if ($totals['speedCost'] > 0)
                <div class="flex justify-between">
                    <span class="text-muted-foreground">{{ $speed['label'] ?? 'Layanan Express' }}:</span>
                    <span class="font-semibold text-primary">+{{ \App\Support\Money::rupiah($totals['speedCost']) }}</span>
                </div>
            @endif
            @if ($totals['grafirCost'] > 0)
                <div class="flex justify-between">
                    <span class="text-muted-foreground">Grafir Ukir Laser:</span>
                    <span class="font-semibold text-primary">+{{ \App\Support\Money::rupiah($totals['grafirCost']) }}</span>
                </div>
            @endif
            @if ($includeCard)
                <div class="flex justify-between">
                    <span class="text-muted-foreground">Kartu Ucapan Wax:</span>
                    <span class="font-semibold">+{{ \App\Support\Money::rupiah($totals['cardPrice']) }}</span>
                </div>
            @endif
            <div class="flex justify-between">
                <span class="text-muted-foreground">Ongkir ({{ $courier['name'] ?? '-' }}):</span>
                <span class="font-semibold">{{ \App\Support\Money::rupiah($totals['ongkir']) }}</span>
            </div>
            <div class="flex justify-between border-t border-border pt-3 text-sm font-bold">
                <span>Total Tagihan:</span>
                <span class="font-display text-base text-primary">{{ \App\Support\Money::rupiah($totals['grandTotal']) }}</span>
            </div>
        </div>

        <div class="mt-6 space-y-2 rounded-2xl border border-border/60 bg-secondary/50 p-4 text-[11px] text-muted-foreground">
            <div class="flex items-center gap-1.5 font-bold text-foreground">
                <x-lucide-shield-check class="size-3.5 text-primary" /> Jaminan Kualitas Kayu Story:
            </div>
            <div>• 100% Kayu Pinus Solid / HPL Presisi</div>
            <div>• Charger Type-C modern &amp; Lampu LED</div>
            <div>• Free Photo Printing &amp; Cutting</div>
            <div>• Review draft desain sebelum diukir</div>
        </div>
    </div>
</aside>
