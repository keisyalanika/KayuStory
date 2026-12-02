@props(['studio'])

<footer class="mt-auto border-t border-border bg-card py-10 text-xs text-muted-foreground">
    <div class="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-4">
        <div class="space-y-3 md:col-span-2">
            <a href="{{ route('home') }}" class="inline-block">
                <img src="/kayu-story-logo.png" alt="Kayu Story — Every Wood Tells a Story" class="mb-1 h-9 w-auto object-contain">
            </a>
            <p class="max-w-sm text-xs leading-relaxed text-muted-foreground">
                Studio kerajinan kado kayu personal berbasis di {{ $studio['city'] }}. Menghadirkan kotak
                kenangan putar presisi berbahan kayu solid alami dengan sentuhan lampu LED hangat.
            </p>
            <div class="space-y-1 pt-1 text-[11px] text-muted-foreground">
                <div>
                    WhatsApp: {{ $studio['whatsapp'] }} · Jam Operasional: {{ $studio['hours'] }}
                </div>
                <div>Workshop: {{ $studio['workshop'] }}</div>
            </div>
        </div>

        <div class="space-y-2">
            <div class="text-[11px] font-bold uppercase tracking-wider text-foreground">Koleksi Kado</div>
            <div>
                <a href="#koleksi" class="transition hover:text-foreground">Spinning Box Premium</a>
            </div>
            <div>
                <a href="#koleksi" class="transition hover:text-foreground">Spinning Box Lite</a>
            </div>
            <div>
                <a href="#lineup" class="transition hover:text-foreground">Varian Kayu &amp; Warna</a>
            </div>
            <div>
                <a href="{{ route('store') }}" class="transition hover:text-foreground">Pesan Kado Sekarang</a>
            </div>
        </div>

        <div class="space-y-2">
            <div class="text-[11px] font-bold uppercase tracking-wider text-foreground">Bantuan &amp; Akun</div>
            <div>
                <a href="#cara-pesan" class="transition hover:text-foreground">Cara Pemesanan</a>
            </div>
            <div>
                <a href="#lacak" class="transition hover:text-foreground">Lacak Status Pesanan</a>
            </div>
            <div>
                <a href="{{ route('login') }}" class="transition hover:text-foreground">Masuk Akun Pelanggan</a>
            </div>
            <div>
                <a href="{{ route('login') }}" class="transition hover:text-foreground">Portal Staff Admin</a>
            </div>
        </div>
    </div>

    <div class="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-border px-6 pt-5 text-[11px] sm:flex-row">
        <span>© 2026 Kayu Story · Every Wood Tells a Story. All rights reserved.</span>
        <span class="text-muted-foreground">Crafted with care in Indonesia</span>
    </div>
</footer>
