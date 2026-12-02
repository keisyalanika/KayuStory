<header class="sticky top-0 z-30 border-b border-border bg-card/90 backdrop-blur">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-2.5">
        <a href="{{ route('home') }}" class="group flex items-center gap-3" title="Kayu Story — Every Wood Tells a Story">
            <img src="/kayu-story-logo.png" alt="Kayu Story — Every Wood Tells a Story" class="h-9 w-auto object-contain transition group-hover:opacity-90 sm:h-10">
        </a>

        <div class="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
                type="button"
                wire:click="setTab('pesan')"
                class="rounded-full px-4 py-1.5 text-xs font-bold transition {{ $activeTab === 'pesan' ? 'bg-wood text-primary-foreground shadow-xs' : 'text-muted-foreground hover:bg-muted' }}"
            >
                Pesan Kado
            </button>

            <button
                type="button"
                wire:click="setTab('ulasan')"
                class="flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition {{ $activeTab === 'ulasan' ? 'bg-wood text-primary-foreground' : 'text-muted-foreground hover:bg-muted' }}"
            >
                <x-lucide-star class="size-3.5 fill-amber-400 text-amber-400" />
                <span>Ulasan Pembeli ({{ $reviews->count() }})</span>
            </button>

            <button
                type="button"
                wire:click="setTab('pesanan-saya')"
                class="flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition {{ $activeTab === 'pesanan-saya' ? 'bg-wood text-primary-foreground' : 'text-muted-foreground hover:bg-muted' }}"
            >
                <x-lucide-package class="size-3.5" />
                <span>Pesanan Saya</span>
                <span class="rounded-full bg-secondary px-1.5 py-0.2 text-[10px] font-bold text-primary">{{ $orders->count() }}</span>
            </button>

            <div class="flex items-center gap-2 border-l border-border pl-2">
                <div class="hidden flex-col text-right sm:flex">
                    <span class="text-xs font-bold text-foreground">{{ $currentUser['name'] ?? 'Keisya Lanika' }}</span>
                    <span class="text-[10px] text-muted-foreground">Pelanggan</span>
                </div>
                <button
                    type="button"
                    wire:click="logout"
                    title="Keluar / Ganti Akun"
                    class="flex size-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                >
                    <x-lucide-log-out class="size-3.5" />
                </button>
            </div>
        </div>
    </div>
</header>
