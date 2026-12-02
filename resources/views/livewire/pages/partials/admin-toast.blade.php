@if ($toastMsg)
    <div
        x-data="{ show: true }"
        x-init="setTimeout(() => show = false, 3500)"
        x-show="show"
        x-transition
        class="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-2xl bg-sidebar px-5 py-3 text-xs font-bold text-sidebar-foreground shadow-soft"
    >
        {{ $toastMsg }}
    </div>
@endif
