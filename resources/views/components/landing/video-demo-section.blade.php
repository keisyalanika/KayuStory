@props(['instagram'])

@php
    $formatCount = function (int|float|null $value): string {
        $value = (int) $value;

        if ($value >= 1000000) {
            return rtrim(rtrim(number_format($value / 1000000, 1, ',', '.'), '0'), ',').'M';
        }

        if ($value >= 1000) {
            return rtrim(rtrim(number_format($value / 1000, 1, ',', '.'), '0'), ',').'K';
        }

        return number_format($value, 0, ',', '.');
    };

    $hasVideo = ! empty($instagram['video']);
@endphp

<section id="video" class="border-t border-border bg-card/50 py-12 md:py-16">
    <div class="mx-auto max-w-6xl space-y-8 px-6">
        <div class="mx-auto max-w-2xl space-y-2 text-center">
            <h2 class="font-display text-2xl font-bold tracking-tight sm:text-3xl">Mekanisme Putar Halus 360°</h2>
            <p class="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Saksikan bagaimana tuas kayu presisi memutar belasan foto kenangan berharga dengan
                pendaran cahaya LED warm yang syahdu.
            </p>
        </div>

        <div class="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-20">
            <div x-data="{ playing: false }" x-on:keydown.escape.window="playing = false; if ($refs.reel) { $refs.reel.pause(); $refs.reel.currentTime = 1; $refs.reel.muted = true; }" class="relative mx-auto w-full max-w-[260px] sm:max-w-[280px]">
                <div class="relative rounded-[3.2rem] bg-gradient-to-br from-[#76767b] via-[#1b1b1d] to-[#3a3a3c] p-[10px] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
                    <span class="absolute -left-[3px] top-[92px] h-8 w-[3px] rounded-l-full bg-[#2c2c2e]"></span>
                    <span class="absolute -left-[3px] top-[134px] h-12 w-[3px] rounded-l-full bg-[#2c2c2e]"></span>
                    <span class="absolute -left-[3px] top-[192px] h-12 w-[3px] rounded-l-full bg-[#2c2c2e]"></span>
                    <span class="absolute -right-[3px] top-[148px] h-16 w-[3px] rounded-r-full bg-[#2c2c2e]"></span>

                    <div class="relative aspect-[9/19.5] overflow-hidden rounded-[2.65rem] bg-white text-[#111]">
                        <div x-show="{{ $hasVideo ? 'true' : '!playing' }}" class="flex h-full flex-col">
                            <div class="flex shrink-0 items-center justify-between px-4 pt-2 text-[10px] font-semibold">
                                <span>{{ now()->timezone('Asia/Jakarta')->format('H:i') }}</span>
                                <div class="flex items-center gap-1">
                                    <x-lucide-signal class="size-3" />
                                    <x-lucide-wifi class="size-3" />
                                    <x-lucide-battery-full class="size-4" />
                                </div>
                            </div>

                            <div class="flex shrink-0 items-center justify-between px-3 py-2">
                                <x-lucide-chevron-left class="size-5" />
                                <span class="text-xs font-semibold">Post</span>
                                <span class="size-5"></span>
                            </div>

                            <div class="flex shrink-0 items-center gap-2 px-3 pb-2">
                                <img src="/kayu-story-logo.png" alt="" class="size-8 rounded-full border border-gray-200 object-contain p-0.5">
                                <div class="min-w-0 flex-1">
                                    <div class="flex items-center gap-1 text-[11px] font-semibold">
                                        <span class="truncate">{{ $instagram['handle'] }}</span>
                                        <span class="text-[#0095f6]">·</span>
                                        <a href="{{ $instagram['profile_url'] }}" target="_blank" rel="noopener noreferrer" class="text-[#0095f6]">Follow</a>
                                    </div>
                                    <div class="text-[10px] text-gray-500">Original audio</div>
                                </div>
                                <x-lucide-more-horizontal class="size-4" />
                            </div>

                            <div class="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-black">
                                <img
                                    x-show="!playing"
                                    src="{{ $instagram['image'] }}"
                                    alt="Reel Spinning Box Kayu Story"
                                    width="1040"
                                    height="1300"
                                    loading="lazy"
                                    class="h-full w-full object-cover"
                                >

                                @if ($hasVideo)
                                    <video
                                        x-cloak
                                        x-show="playing"
                                        x-ref="reel"
                                        src="{{ $instagram['video'] }}"
                                        poster="{{ $instagram['image'] }}"
                                        controls
                                        playsinline
                                        preload="metadata"
                                        class="h-full w-full bg-black object-cover"
                                    ></video>
                                @endif

                                <button
                                    type="button"
                                    x-show="!playing"
                                    x-on:click="playing = true{{ $hasVideo ? '; $nextTick(() => { $refs.reel.muted = false; $refs.reel.play(); })' : '' }}"
                                    class="absolute inset-0 flex items-center justify-center bg-black/10"
                                    aria-label="Putar video reel Spinning Box"
                                >
                                    <span class="flex size-11 items-center justify-center rounded-full bg-white/90 text-black shadow-lg">
                                        <x-lucide-play class="ml-0.5 size-5 fill-current" />
                                    </span>
                                </button>

                                @if ($hasVideo)
                                    <span x-show="!playing" class="absolute bottom-2 right-2 flex size-6 items-center justify-center rounded-full bg-black/65 text-white">
                                        <x-lucide-volume-x class="size-3" />
                                    </span>
                                @endif
                            </div>

                            <div class="flex shrink-0 items-center justify-between px-3 pt-2">
                                <div class="flex items-center gap-3">
                                    <x-lucide-heart class="size-5" />
                                    <span class="flex items-center gap-1">
                                        <x-lucide-message-circle class="size-5" />
                                        <span class="text-[9px] font-semibold">{{ $formatCount($instagram['comments'] ?? 0) }}</span>
                                    </span>
                                    <span class="flex items-center gap-1">
                                        <x-lucide-send class="size-5" />
                                        <span class="text-[9px] font-semibold">{{ $formatCount($instagram['shares'] ?? 0) }}</span>
                                    </span>
                                </div>
                                <span class="flex items-center gap-1">
                                    <x-lucide-bookmark class="size-5" />
                                    <span class="text-[9px] font-semibold">{{ $formatCount($instagram['saves'] ?? 0) }}</span>
                                </span>
                            </div>

                            <div class="shrink-0 px-3 pt-1.5 text-[10px] font-semibold">
                                @if (! empty($instagram['liked_by']))
                                    Liked by <span class="font-semibold">{{ $instagram['liked_by'] }}</span> and {{ $formatCount($instagram['likes'] ?? 0) }} others
                                @else
                                    {{ $formatCount($instagram['likes'] ?? 0) }} likes
                                @endif
                            </div>

                            <div class="shrink-0 px-3 pt-1 text-[10px] leading-snug">
                                <span class="font-semibold">{{ $instagram['handle'] }}</span>
                                {{ $instagram['caption'] }}
                            </div>

                            <div class="shrink-0 px-3 pt-1 text-[10px] text-gray-500">
                                View all {{ $formatCount($instagram['comments'] ?? 0) }} comments
                            </div>

                            <div class="mt-auto flex shrink-0 items-center justify-around border-t border-gray-200 px-2 py-2">
                                <x-lucide-home class="size-5" />
                                <x-lucide-search class="size-5" />
                                <x-lucide-clapperboard class="size-5" />
                                <x-lucide-shopping-bag class="size-5" />
                                <span class="relative inline-flex size-6 items-center justify-center rounded-full border border-gray-300 p-0.5">
                                    <img src="/kayu-story-logo.png" alt="" class="h-full w-full rounded-full object-contain">
                                    <span class="absolute -right-1 -top-1 size-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
                                </span>
                            </div>
                        </div>

                        <div class="pointer-events-none absolute left-1/2 top-1.5 z-40 h-5 w-[80px] -translate-x-1/2 rounded-full bg-black">
                            <span class="absolute right-2.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-[#17171a] ring-1 ring-white/10"></span>
                        </div>

                        @if (! $hasVideo)
                            <div x-cloak x-show="playing" class="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-black px-6 text-center text-white">
                                <p class="text-xs font-semibold">Video lokal belum tersedia.</p>
                                <p class="text-[10px] leading-relaxed text-white/65">
                                    Tambahkan file reel ke <span class="font-mono">public/videos/reel.mp4</span>
                                    lalu isi <span class="font-mono">instagram.video</span> di config.
                                </p>
                                <a href="{{ $instagram['reel_url'] }}" target="_blank" rel="noopener noreferrer" class="rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-black">
                                    Buka di Instagram
                                </a>
                            </div>
                        @endif
                    </div>
                </div>

            </div>

            <div class="space-y-5">
                <div class="space-y-2">
                    <span class="text-xs font-bold uppercase tracking-wider text-primary">Kualitas Pengerjaan</span>
                    <h3 class="font-display text-xl font-bold sm:text-2xl">Setiap Putaran Menyimpan Cerita Indah</h3>
                    <p class="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        Video memperlihatkan mekanisme putar hand-crafted dari workshop Kayu Story. Tuas
                        kayu dapat diputar 360 derajat untuk memperlihatkan urutan foto spesial bersama
                        pasangan, sahabat, atau keluarga secara berurutan.
                    </p>
                </div>

                <div class="grid gap-3 text-xs sm:grid-cols-2">
                    <div class="space-y-1 rounded-2xl border border-border bg-card p-3.5 shadow-xs">
                        <div class="flex items-center gap-2 font-bold text-foreground">
                            <x-lucide-rotate-ccw class="size-4 text-primary" />
                            <span>Mekanisme Putar Presisi</span>
                        </div>
                        <p class="text-[11px] leading-relaxed text-muted-foreground">
                            Tuas samping kayu halus, memutar hingga 15–16 cetakan foto kenangan tanpa macet.
                        </p>
                    </div>

                    <div class="space-y-1 rounded-2xl border border-border bg-card p-3.5 shadow-xs">
                        <div class="flex items-center gap-2 font-bold text-foreground">
                            <span class="size-2 rounded-full bg-amber-400"></span>
                            <span>Lampu LED Warm White</span>
                        </div>
                        <p class="text-[11px] leading-relaxed text-muted-foreground">
                            Pendaran lampu estetik di dalam box menciptakan suasana hangat dan tenang di
                            ruangan kamar.
                        </p>
                    </div>

                    <div class="space-y-1 rounded-2xl border border-border bg-card p-3.5 shadow-xs">
                        <div class="flex items-center gap-2 font-bold text-foreground">
                            <x-lucide-zap class="size-4 text-accent" />
                            <span>Charger Port Type-C</span>
                        </div>
                        <p class="text-[11px] leading-relaxed text-muted-foreground">
                            Praktis dan modern tanpa repot ganti baterai, cukup hubungkan kabel charger
                            Type-C.
                        </p>
                    </div>

                    <div class="space-y-1 rounded-2xl border border-border bg-card p-3.5 shadow-xs">
                        <div class="flex items-center gap-2 font-bold text-foreground">
                            <x-lucide-check class="size-4 text-primary" />
                            <span>Gratis Cetak &amp; Pasang Foto</span>
                        </div>
                        <p class="text-[11px] leading-relaxed text-muted-foreground">
                            Kirimkan foto Anda, tim kami akan mencetak di kertas foto tebal dan memasangnya
                            siap berputar.
                        </p>
                    </div>
                </div>

                <div class="flex flex-wrap items-center gap-3 pt-1">
                    <a href="{{ route('store') }}" class="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95">
                        <x-lucide-shopping-bag class="size-4" />
                        <span>Pesan Spinning Box Sekarang</span>
                    </a>

                    <a href="{{ $instagram['reel_url'] }}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4.5 py-2.5 text-xs font-semibold text-foreground transition hover:bg-muted">
                        <x-lucide-instagram class="size-4 text-pink-600" />
                        <span>Tonton di Instagram Reels</span>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>
