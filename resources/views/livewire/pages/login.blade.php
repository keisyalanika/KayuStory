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
                @if ($role === 'customer')
                    <div class="space-y-4">
                        <div class="text-center">
                            <h2 class="text-sm font-bold text-foreground">Masuk sebagai pelanggan</h2>
                            <p class="mt-1 text-xs leading-relaxed text-muted-foreground">
                                Gunakan akun Google untuk memesan, menyimpan foto, dan melacak pesanan.
                            </p>
                        </div>

                        <button
                            type="button"
                            wire:click="loginWithGoogle"
                            wire:loading.attr="disabled"
                            class="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold text-foreground shadow-xs transition hover:bg-muted disabled:opacity-60"
                        >
                            <svg class="size-5" viewBox="0 0 24 24" aria-hidden="true">
                                <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"/>
                                <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.88-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.09A12 12 0 0 0 12 24z"/>
                                <path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.27a12 12 0 0 0 0 10.76l4-3.09z"/>
                                <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44A11.57 11.57 0 0 0 12 0 12 12 0 0 0 1.27 6.62l4 3.09C6.22 6.86 8.87 4.75 12 4.75z"/>
                            </svg>
                            <span wire:loading.remove wire:target="loginWithGoogle">Lanjutkan dengan Google</span>
                            <span wire:loading wire:target="loginWithGoogle">Menghubungkan...</span>
                        </button>

                        <p class="text-center text-[10px] leading-relaxed text-muted-foreground">
                            Login pelanggan hanya tersedia melalui Google.
                        </p>
                    </div>
                @else
                    <form wire:submit="login" class="space-y-4">
                        <div>
                            <label class="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">Email Staff Internal</label>
                            <div class="relative">
                                <x-lucide-mail class="absolute left-3.5 top-3 size-4 text-muted-foreground" />
                                <input
                                    type="email"
                                    wire:model="email"
                                    required
                                    placeholder="admin@kayustorygift.com"
                                    class="input pl-10 text-sm"
                                >
                            </div>
                            @error('email')
                                <span class="mt-1 block text-[10px] font-semibold text-destructive">{{ $message }}</span>
                            @enderror
                        </div>

                        <div>
                            <label class="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">Kata Sandi</label>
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
                            class="flex w-full items-center justify-center gap-2 rounded-2xl bg-sidebar py-3.5 text-sm font-bold text-sidebar-foreground shadow-soft transition hover:bg-sidebar-accent disabled:opacity-60"
                        >
                            <span wire:loading.remove wire:target="login">Masuk ke Dashboard Internal</span>
                            <span wire:loading wire:target="login">Memproses masuk...</span>
                            <x-lucide-arrow-right class="size-4" wire:loading.remove wire:target="login" />
                        </button>
                    </form>
                @endif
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
