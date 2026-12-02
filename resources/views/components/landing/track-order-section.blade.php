@props(['exampleOrderId'])

<section id="lacak" class="mx-auto max-w-3xl space-y-5 px-6 py-12 text-center md:py-16">
    <span class="text-xs font-bold uppercase tracking-wider text-primary">Layanan Pelanggan</span>
    <h2 class="font-display text-2xl font-bold tracking-tight sm:text-3xl">Lacak Status Pesanan Kamu</h2>
    <p class="mx-auto max-w-md text-xs text-muted-foreground sm:text-sm">
        Masukkan kode pesanan Anda (contoh: <b>{{ $exampleOrderId }}</b>) untuk melihat proses pengerjaan
        dan nomor resi pengiriman kurir.
    </p>

    <form wire:submit="track" class="mx-auto flex max-w-md flex-col items-center gap-3 pt-2 sm:flex-row">
        <div class="relative w-full">
            <x-lucide-search class="absolute left-3.5 top-3.5 size-4 text-muted-foreground" />
            <input
                type="text"
                wire:model="trackCode"
                placeholder="Masukkan Kode Pesanan (cth: {{ $exampleOrderId }})"
                class="input py-2.5 pl-10 font-mono text-xs font-bold"
            >
        </div>
        <button type="submit" class="w-full whitespace-nowrap rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95 sm:w-auto">
            Lacak Pesanan →
        </button>
    </form>
</section>
