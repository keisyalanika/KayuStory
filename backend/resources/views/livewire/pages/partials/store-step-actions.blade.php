<div class="mt-8 flex items-center justify-between border-t border-border pt-5">
    @if ($wizardStep > 0)
        <button type="button" wire:click="previousStep" class="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-semibold hover:bg-muted">
            <x-lucide-arrow-left class="size-3.5" /> Sebelumnya
        </button>
    @else
        <div></div>
    @endif

    @if ($wizardStep < 2)
        <button type="button" wire:click="nextStep" class="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft">
            Lanjut <x-lucide-arrow-right class="size-3.5" />
        </button>
    @elseif ($wizardStep === 2)
        <button type="button" wire:click="submitOrder" wire:loading.attr="disabled" class="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft disabled:opacity-60">
            <span wire:loading.remove wire:target="submitOrder">Buat Pesanan &amp; Bayar</span>
            <span wire:loading wire:target="submitOrder">Menyimpan pesanan...</span>
            <x-lucide-arrow-right class="size-3.5" wire:loading.remove wire:target="submitOrder" />
        </button>
    @else
        <button type="button" wire:click="setTab('pesanan-saya')" class="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft">
            Buka Pesanan Saya &amp; Lacak <x-lucide-arrow-right class="size-3.5" />
        </button>
    @endif
</div>
