<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Collection;

class Review extends Model
{
    protected $keyType = 'string';

    public $incrementing = false;

    protected $fillable = ['id', 'order_id', 'data'];

    protected $casts = ['data' => 'array'];

    /**
     * @return Collection<int, array<string, mixed>>
     */
    public static function allData(): Collection
    {
        return static::query()
            ->orderBy('created_at')
            ->orderBy('id')
            ->get()
            ->map(fn (self $review) => $review->data)
            ->values();
    }
}
