<div class="flex min-h-screen bg-background font-sans text-foreground">
    @include('livewire.pages.partials.admin-toast')

    @include('livewire.pages.partials.admin-sidebar')

    <main class="flex flex-1 flex-col overflow-x-hidden">
        @include('livewire.pages.partials.admin-topbar')

        <div class="flex-1 space-y-6 p-6">
            @if ($activeModule === 'overview')
                @include('livewire.pages.partials.admin-overview')
            @elseif ($activeModule === 'orders')
                @include('livewire.pages.partials.admin-orders')
            @elseif ($activeModule === 'design')
                @include('livewire.pages.partials.admin-design')
            @elseif ($activeModule === 'production')
                @include('livewire.pages.partials.admin-production')
            @elseif ($activeModule === 'shipping')
                @include('livewire.pages.partials.admin-shipping')
            @else
                @include('livewire.pages.partials.admin-finance')
            @endif
        </div>
    </main>

    @include('livewire.pages.partials.admin-drawer')
</div>
