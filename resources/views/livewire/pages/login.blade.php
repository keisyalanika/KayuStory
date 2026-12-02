<div class="flex min-h-screen flex-col justify-between bg-background font-sans text-foreground">
    <x-auth.header />

    <main class="my-auto flex items-center justify-center px-6 py-12">
        <div class="w-full max-w-md space-y-6">
            <div class="space-y-2 text-center">
                <div class="mb-1 flex justify-center">
                    <img src="/kayu-story-logo.png" alt="Kayu Story" class="h-10 w-auto object-contain">
                </div>
                <h1 class="font-display text-2xl font-bold">Selamat Datang</h1>
                <p class="text-sm text-muted-foreground">
                    Pilih akses masuk untuk melanjutkan ke layanan Kayu Story
                </p>
            </div>

            <div class="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-muted p-1.5">
                <button
                    type="button"
                    wire:click="setRole('customer')"
                    class="flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition {{ $role === 'customer' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground' }}"
                >
                    <x-lucide-shopping-bag class="size-4 text-primary" />
                    <span>Pelanggan (User)</span>
                </button>
                <button
                    type="button"
                    wire:click="setRole('admin')"
                    class="flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition {{ $role === 'admin' ? 'bg-sidebar text-sidebar-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground' }}"
                >
                    <x-lucide-shield-check class="size-4 text-sidebar-primary" />
                    <span>Admin / Staff</span>
                </button>
            </div>

            <div class="rounded-3xl border border-border bg-card p-7 shadow-soft">
                <form wire:submit="login" class="space-y-4">
                    <div>
                        <label class="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                            {{ $role === 'customer' ? 'Alamat Email / No. WhatsApp' : 'Email Staff Internal' }}
                        </label>
                        <div class="relative">
                            <x-lucide-mail class="absolute left-3.5 top-3 size-4 text-muted-foreground" />
                            <input
                                type="text"
                                wire:model="email"
                                required
                                placeholder="{{ $role === 'customer' ? 'cth: keisya.lanika@gmail.com atau 0812345678' : 'admin@kayustorygift.com' }}"
                                class="input pl-10 text-sm"
                            >
                        </div>
                        @error('email')
                            <span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>
                        @enderror
                    </div>

                    <div>
                        <div class="mb-1.5 flex items-center justify-between">
                            <label class="text-xs font-bold uppercase text-muted-foreground">Kata Sandi</label>
                            <a href="#" class="text-[11px] font-semibold text-primary hover:underline">Lupa sandi?</a>
                        </div>
                        <div class="relative">
                            <x-lucide-lock class="absolute left-3.5 top-3 size-4 text-muted-foreground" />
                            <input
                                type="{{ $showPassword ? 'text' : 'password' }}"
                                wire:model="password"
                                required
                                placeholder="Masukkan kata sandi..."
                                class="input pr-10 pl-10 text-sm"
                            >
                            <button
                                type="button"
                                wire:click="$toggle('showPassword')"
                                class="absolute right-3.5 top-3 text-muted-foreground hover:text-foreground"
                            >
                                @if ($showPassword)
                                    <x-lucide-eye-off class="size-4" />
                                @else
                                    <x-lucide-eye class="size-4" />
                                @endif
                            </button>
                        </div>
                        @error('password')
                            <span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>
                        @enderror
                    </div>

                    @if ($errorMsg)
                        <div class="rounded-xl bg-destructive/10 p-3 text-xs font-semibold text-destructive">
                            {{ $errorMsg }}
                        </div>
                    @endif

                    <button
                        type="submit"
                        wire:loading.attr="disabled"
                        class="flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold shadow-soft transition disabled:opacity-60 {{ $role === 'customer' ? 'bg-wood text-primary-foreground hover:opacity-95' : 'bg-sidebar text-sidebar-foreground hover:bg-sidebar-accent' }}"
                    >
                        <span wire:loading.remove>
                            {{ $role === 'customer' ? 'Masuk ke Toko Pelanggan' : 'Masuk ke Dashboard Internal' }}
                        </span>
                        <span wire:loading>Memproses masuk...</span>
                        <x-lucide-arrow-right class="size-4" wire:loading.remove />
                    </button>
                </form>

                <div class="mt-6 space-y-2 border-t border-border pt-5">
                    <span class="block text-center text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        Akses Cepat (Demo Langsung)
                    </span>

                    <div class="mt-2 grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            wire:click="quickCustomer"
                            class="rounded-xl border border-border bg-secondary/50 p-2.5 text-left transition hover:bg-secondary"
                        >
                            <div class="text-[10px] font-bold uppercase text-primary">Demo Pelanggan</div>
                            <div class="truncate text-xs font-semibold text-foreground">Keisya (User)</div>
                            <div class="text-[10px] text-muted-foreground">Pesan &amp; Lacak</div>
                        </button>

                        <button
                            type="button"
                            wire:click="quickAdmin"
                            class="rounded-xl border border-border bg-sidebar/10 p-2.5 text-left transition hover:bg-sidebar/20"
                        >
                            <div class="text-[10px] font-bold uppercase text-sidebar-primary">Demo Internal</div>
                            <div class="truncate text-xs font-semibold text-foreground">Admin Toko</div>
                            <div class="text-[10px] text-muted-foreground">Kelola Pesanan</div>
                        </button>
                    </div>
                </div>
            </div>

            <p class="text-center text-xs text-muted-foreground">
                Belum punya akun pemesanan?
                <a href="{{ route('store') }}" class="font-semibold text-primary underline">
                    Pesan kado langsung tanpa registrasi
                </a>
            </p>
        </div>
    </main>

    <x-auth.footer />
</div>
