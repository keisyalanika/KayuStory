@php
    $wizardSteps = ['1. Pilih Produk', '2. Kustomisasi & Foto', '3. Pengiriman', '4. Pembayaran'];
@endphp

<div>
    <div class="mx-auto mb-5 max-w-3xl">
        <div class="grid grid-cols-4 gap-2">
            @foreach ($wizardSteps as $index => $label)
                <button
                    type="button"
                    wire:click="goToStep({{ $index }})"
                    class="cursor-pointer rounded-2xl border p-2.5 text-center transition {{ $wizardStep === $index ? 'border-primary bg-primary/10 shadow-xs' : ($index < $wizardStep ? 'border-border bg-card text-foreground hover:bg-secondary' : 'border-transparent bg-muted/40 text-muted-foreground') }}"
                >
                    <div class="mx-auto mb-1 flex size-6 items-center justify-center rounded-full text-xs font-bold {{ $index < $wizardStep ? 'bg-accent text-accent-foreground' : ($index === $wizardStep ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground') }}">
                        {{ $index < $wizardStep ? '✓' : $index + 1 }}
                    </div>
                    <span class="block truncate text-xs font-semibold">{{ $label }}</span>
                </button>
            @endforeach
        </div>
    </div>

    <div class="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div class="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            @if ($wizardStep === 0)
                @include('livewire.pages.partials.store-step-products')
            @elseif ($wizardStep === 1)
                @include('livewire.pages.partials.store-step-customize')
            @elseif ($wizardStep === 2)
                @include('livewire.pages.partials.store-step-shipping')
            @else
                @include('livewire.pages.partials.store-step-payment')
            @endif

            @include('livewire.pages.partials.store-step-actions')
        </div>

        @include('livewire.pages.partials.store-order-summary')
    </div>
</div>
