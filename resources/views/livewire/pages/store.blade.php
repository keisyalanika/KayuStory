<div class="flex min-h-screen flex-col bg-background font-sans text-foreground">
    @include('livewire.pages.partials.store-toast')

    @include('livewire.pages.partials.store-header')

    <main class="mx-auto w-full max-w-6xl flex-1 px-6 py-6">
        @if ($activeTab === 'pesan')
            @include('livewire.pages.partials.store-wizard')
        @elseif ($activeTab === 'ulasan')
            @include('livewire.pages.partials.store-reviews')
        @else
            @include('livewire.pages.partials.store-my-orders')
        @endif
    </main>

    @include('livewire.pages.partials.store-footer')

    @include('livewire.pages.partials.store-modals')
</div>
