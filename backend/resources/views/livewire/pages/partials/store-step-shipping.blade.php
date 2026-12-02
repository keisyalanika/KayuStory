<div class="space-y-6">
    <div>
        <h2 class="font-display text-2xl font-bold">Alamat Pengiriman Lengkap</h2>
        <p class="mt-0.5 text-xs text-muted-foreground">
            Lengkapi detail alamat dan patokan rumah agar kurir ekspedisi tidak bingung saat mengantar kado.
        </p>
    </div>

    <div class="space-y-5">
        <div class="grid gap-4 sm:grid-cols-2">
            <div>
                <label class="mb-1 block text-xs font-bold uppercase text-muted-foreground">Nama Lengkap Penerima Kado *</label>
                <input wire:model="shippingDetails.name" placeholder="Cth: Keisya Lanika" class="input text-sm">
                @error('shippingDetails.name')<span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>@enderror
            </div>
            <div>
                <label class="mb-1 block text-xs font-bold uppercase text-muted-foreground">Nomor WhatsApp / HP Aktif *</label>
                <input wire:model="shippingDetails.phone" placeholder="Cth: 081234567890" class="input text-sm">
                @error('shippingDetails.phone')
                    <span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>
                @else
                    <span class="mt-0.5 block text-[10px] text-muted-foreground">Kurir akan menghubungi nomor ini saat paket tiba</span>
                @enderror
            </div>
        </div>

        <div>
            <label class="mb-1 block text-xs font-bold uppercase text-muted-foreground">Alamat Jalan &amp; Nomor Rumah / RT / RW *</label>
            <input wire:model="shippingDetails.street" placeholder="Cth: Jl. Soekarno Hatta No. 45, RT 03 / RW 07" class="input text-sm">
            @error('shippingDetails.street')<span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>@enderror
        </div>

        <div class="space-y-1.5 rounded-2xl border-2 border-amber-400/70 bg-amber-500/10 p-4">
            <label class="flex items-center gap-1.5 text-xs font-bold uppercase text-foreground">
                <x-lucide-map-pin class="size-4 text-amber-500" />
                <span>Patokan Lokasi Rumah (PENTING untuk Kurir) *</span>
            </label>
            <input wire:model="shippingDetails.benchmark" placeholder="Cth: Pagar hitam kayu, seberang Indomaret Lowokwaru, samping gerai fotokopi" class="input bg-card text-sm">
            <p class="text-[11px] text-muted-foreground">
                Tuliskan warna pagar, seberang toko, masjid, pos satpam, atau ciri khas sekitar agar kurir langsung sampai tanpa tersasar.
            </p>
            @error('shippingDetails.benchmark')<span class="block text-[10px] font-semibold text-destructive">{{ $message }}</span>@enderror
        </div>

        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
                <label class="mb-1 block text-xs font-bold uppercase text-muted-foreground">Provinsi *</label>
                <input wire:model="shippingDetails.province" placeholder="Cth: Jawa Timur" class="input text-xs">
                @error('shippingDetails.province')<span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>@enderror
            </div>
            <div>
                <label class="mb-1 block text-xs font-bold uppercase text-muted-foreground">Kota / Kabupaten *</label>
                <input wire:model="shippingDetails.city" placeholder="Cth: Kota {{ $config['studio']['city'] }}" class="input text-xs">
                @error('shippingDetails.city')<span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>@enderror
            </div>
            <div>
                <label class="mb-1 block text-xs font-bold uppercase text-muted-foreground">Kecamatan *</label>
                <input wire:model="shippingDetails.district" placeholder="Cth: Lowokwaru" class="input text-xs">
                @error('shippingDetails.district')<span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>@enderror
            </div>
            <div>
                <label class="mb-1 block text-xs font-bold uppercase text-muted-foreground">Kelurahan / Desa *</label>
                <input wire:model="shippingDetails.subdistrict" placeholder="Cth: Jatimulyo" class="input text-xs">
                @error('shippingDetails.subdistrict')<span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>@enderror
            </div>
            <div>
                <label class="mb-1 block text-xs font-bold uppercase text-muted-foreground">Kode Pos (5 Digit) *</label>
                <input wire:model="shippingDetails.postalCode" maxlength="5" placeholder="Cth: 65141" class="input font-mono text-xs font-bold">
                @error('shippingDetails.postalCode')<span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>@enderror
            </div>
            <div>
                <label class="mb-1 block text-xs font-bold uppercase text-muted-foreground">Catatan untuk Kurir (Opsional)</label>
                <input wire:model="shippingDetails.courierNote" placeholder="Cth: Titip di pos satpam bila rumah sepi" class="input text-xs">
            </div>
        </div>

        <div class="pt-2">
            <label class="mb-2 block text-xs font-bold uppercase text-muted-foreground">Pilihan Ekspedisi</label>
            <div class="grid gap-3 sm:grid-cols-3">
                @foreach ($config['couriers'] as $courier)
                    <button
                        type="button"
                        wire:click="selectCourier('{{ $courier['id'] }}')"
                        class="rounded-2xl border-2 p-3.5 text-left transition {{ $selectedCourierId === $courier['id'] ? 'border-primary bg-primary/5 shadow-xs ring-1 ring-primary/30' : 'border-border bg-card hover:bg-secondary' }}"
                    >
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-bold">{{ $courier['name'] }}</span>
                            <span class="text-xs font-bold text-primary">{{ \App\Support\Money::rupiah($courier['price']) }}</span>
                        </div>
                        <div class="mt-1 text-[11px] text-muted-foreground">Estimasi Sampai: {{ $courier['est'] }}</div>
                    </button>
                @endforeach
            </div>
        </div>
    </div>
</div>
