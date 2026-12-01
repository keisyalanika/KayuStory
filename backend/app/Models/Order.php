<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Collection;

class Order extends Model
{
    protected $keyType = 'string';

    public $incrementing = false;

    protected $fillable = ['id', 'data'];

    protected $casts = ['data' => 'array'];

    /**
     * @return Collection<int, array<string, mixed>>
     */
    public static function allData(): Collection
    {
        return static::query()
            ->orderByDesc('id')
            ->get()
            ->map(fn (self $order) => $order->data)
            ->values();
    }
}
