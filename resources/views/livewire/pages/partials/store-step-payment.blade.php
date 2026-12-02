@php
    $paymentOrder = $pendingOrderId ? \App\Models\Order::find($pendingOrderId)?->data : null;
@endphp

<div class="space-y-6">
    <div>
        <h2 class="font-display text-2xl font-bold">Pembayaran Pesanan</h2>
        <p class="mt-0.5 text-xs text-muted-foreground">
            Pilih metode pembayaran aman. Verifikasi otomatis tanpa perlu kirim struk.
        </p>
        @if ($pendingOrderId)
            <div class="mt-2 inline-flex rounded-full bg-secondary px-3 py-1 text-[11px] font-bold text-primary">
                Kode Pesanan: #{{ $pendingOrderId }}
            </div>
        @endif
    </div>

    <div class="grid gap-3 sm:grid-cols-3">
        @foreach ($config['paymentMethods'] as $method)
            <button
                type="button"
                wire:click="setPaymentMethod('{{ $method }}')"
                class="flex flex-col items-center justify-center rounded-2xl border-2 p-4 text-center transition {{ $paymentMethod === $method ? 'border-primary bg-primary/5 shadow-xs' : 'border-border bg-card hover:bg-secondary' }}"
            >
                @if (str_contains($method, 'QRIS'))
                    <x-lucide-qr-code class="mb-1.5 size-6 text-primary" />
                @else
                    <x-lucide-credit-card class="mb-1.5 size-6 text-primary" />
                @endif
                <span class="text-xs font-bold">{{ $method }}</span>
            </button>
        @endforeach
    </div>

    @if (str_contains($paymentMethod, 'QRIS'))
        <div class="rounded-2xl border border-border bg-muted/20 p-6 text-center">
            <div class="mx-auto flex size-44 items-center justify-center rounded-2xl bg-white p-3 shadow-md ring-1 ring-border">
                <div class="grid size-36 grid-cols-8 gap-0.5">
                    @foreach (range(0, 63) as $i)
                        <span class="rounded-xs {{ ($i * 13 + 7) % 3 === 0 || ($i >= 0 && $i < 3) || ($i >= 5 && $i < 8) ? 'bg-black' : 'bg-transparent' }}"></span>
                    @endforeach
                </div>
            </div>
            <div class="mt-4">
                <div class="font-display text-2xl font-bold text-primary">{{ \App\Support\Money::rupiah($totals['grandTotal']) }}</div>
                <p class="mt-1 text-xs text-muted-foreground">
                    Pindai kode QRIS menggunakan GoPay, OVO, ShopeePay, BCA Mobile, atau Livin Mandiri
                </p>
                <div class="mt-2 inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                    <x-lucide-clock class="size-3.5" /> Batas waktu pembayaran: 14:52
                </div>
            </div>
        </div>
    @else
        <div class="space-y-2 rounded-2xl border border-border bg-muted/20 p-6 text-center">
            <div class="text-xs font-bold uppercase text-muted-foreground">Nomor Virtual Account {{ $paymentMethod }}:</div>
            <div class="font-mono text-2xl font-bold tracking-widest text-primary">8809 1142 9901 2831</div>
            <div class="text-xs text-muted-foreground">Total tagihan: <b>{{ \App\Support\Money::rupiah($totals['grandTotal']) }}</b></div>
        </div>
    @endif

    @if ($paymentOrder)
        <div class="rounded-2xl border border-border bg-card p-4 text-xs text-muted-foreground">
            Pesanan <b class="text-foreground">#{{ $paymentOrder['id'] }}</b> sudah dibuat dan menunggu konfirmasi pembayaran sebesar
            <b class="text-primary">{{ \App\Support\Money::rupiah($paymentOrder['total']) }}</b>.
        </div>
    @endif

    <div class="pt-2">
        <button
            type="button"
            wire:click="confirmPayment"
            wire:loading.attr="disabled"
            class="flex w-full items-center justify-center gap-2 rounded-2xl bg-accent p-4 text-center text-sm font-bold text-accent-foreground shadow-soft transition hover:opacity-95 disabled:opacity-60"
        >
            <x-lucide-check class="size-5" />
            <span wire:loading.remove wire:target="confirmPayment">Saya Sudah Membayar (Verifikasi Otomatis)</span>
            <span wire:loading wire:target="confirmPayment">Memverifikasi pembayaran...</span>
        </button>
    </div>
</div>
