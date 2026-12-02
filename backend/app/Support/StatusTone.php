<?php

namespace App\Support;

class StatusTone
{
    public static function classes(string $status): string
    {
        return match ($status) {
            'Menunggu Bayar' => 'border-amber-300 bg-amber-100 text-amber-900',
            'Lunas' => 'border-blue-300 bg-blue-100 text-blue-900',
            'Desain' => 'border-purple-300 bg-purple-100 text-purple-900',
            'Review Draft' => 'border-indigo-300 bg-indigo-100 text-indigo-900 ring-2 ring-indigo-400/30',
            'Revisi Diminta' => 'border-rose-300 bg-rose-100 text-rose-900',
            'Desain Disetujui' => 'border-emerald-300 bg-emerald-100 text-emerald-900',
            'Produksi' => 'border-amber-400 bg-amber-100 text-amber-950',
            'Packing' => 'border-orange-300 bg-orange-100 text-orange-950',
            'Dikirim' => 'border-cyan-300 bg-cyan-100 text-cyan-900',
            'Diterima' => 'border-emerald-700 bg-emerald-600 text-white',
            'Kedaluwarsa' => 'border-stone-300 bg-stone-100 text-stone-700',
            default => 'border-border bg-secondary text-primary',
        };
    }
}
