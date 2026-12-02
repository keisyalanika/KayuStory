@props(['reviewCount', 'promoExpiry'])

<div class="border-b border-border bg-sidebar px-6 py-2 text-xs text-sidebar-foreground">
    <div class="mx-auto flex max-w-6xl items-center justify-between">
        <div class="flex items-center gap-2">
            <span class="rounded-full border border-sidebar-primary/40 bg-sidebar-primary/20 px-2.5 py-0.5 text-[10px] font-semibold text-sidebar-primary">
                Penawaran Terbatas
            </span>
            <span class="text-[11px] font-medium sm:text-xs">
                Gratis Cetak &amp; Pasang 16 Foto Kenangan · Promo Spesial hingga {{ $promoExpiry }}
            </span>
        </div>
        <div class="hidden items-center gap-3 text-[11px] text-sidebar-foreground/80 sm:flex">
            <span>Charger Type-C &amp; Lampu LED Warm</span>
            <span>·</span>
            <span>Garansi Pengiriman Aman</span>
            <span>·</span>
            <a href="{{ route('login') }}" class="font-semibold text-sidebar-primary hover:underline">Masuk Akun</a>
        </div>
    </div>
</div>

<header class="sticky top-0 z-30 border-b border-border/80 bg-card/95 backdrop-blur-md">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-2.5">
        <div class="flex items-center gap-8 lg:gap-10">
            <a href="{{ route('home') }}" class="group flex shrink-0 items-center" title="Kayu Story — Every Wood Tells a Story">
                <img src="/kayu-story-logo.png" alt="Kayu Story — Every Wood Tells a Story" class="h-9 w-auto object-contain transition group-hover:opacity-90 sm:h-10">
            </a>

            <nav class="hidden items-center gap-5 text-xs font-semibold text-muted-foreground lg:flex">
                <a href="#video" class="flex items-center gap-1.5 transition hover:text-foreground">
                    <x-lucide-play class="size-3 text-primary" />
                    <span>Video Workshop</span>
                </a>
                <a href="#koleksi" class="transition hover:text-foreground">Koleksi Box</a>
                <a href="#lineup" class="transition hover:text-foreground">Varian Kayu</a>
                <a href="#cara-pesan" class="transition hover:text-foreground">Cara Pesan</a>
                <a href="#lacak" class="transition hover:text-foreground">Lacak Pesanan</a>
                <a href="#testimoni" class="transition hover:text-foreground">Ulasan Pembeli ({{ $reviewCount }})</a>
            </nav>
        </div>

        <div class="flex items-center gap-2.5">
            <a href="{{ route('login') }}" class="rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted">
                Masuk
            </a>
            <a href="{{ route('store') }}" class="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95">
                <x-lucide-shopping-bag class="size-3.5" />
                <span>Pesan Kado</span>
            </a>
        </div>
    </div>
</header>
