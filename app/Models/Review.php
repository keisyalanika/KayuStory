<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Collection;

class Review extends Model
{
    protected $keyType = 'string';

    public $incrementing = false;

    protected $fillable = [
        'id',
        'order_id',
        'product_id',
        'user_name',
        'product_name',
        'rating',
        'reviewed_at',
        'comment',
        'photo_url',
        'verified_buyer',
        'data',
    ];

    protected $casts = [
        'product_id' => 'integer',
        'rating' => 'integer',
        'reviewed_at' => 'date',
        'verified_buyer' => 'boolean',
        'data' => 'array',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class, 'order_id');
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    /**
     * @return Collection<int, array<string, mixed>>
     */
    public static function allData(): Collection
    {
        return static::query()
            ->orderBy('created_at')
            ->orderBy('id')
            ->get()
            ->map(fn (self $review): array => $review->toLegacyArray())
            ->values();
    }

    /**
     * @return array<string, mixed>
     */
    public function toLegacyArray(): array
    {
        return [
            'id' => $this->id,
            'orderId' => $this->order_id,
            'userName' => $this->user_name,
            'productName' => $this->product_name,
            'rating' => $this->rating,
            'date' => $this->reviewed_at?->day.' '.$this->reviewed_at?->translatedFormat('M Y'),
            'comment' => $this->comment,
            'photoUrl' => $this->photo_url,
            'verifiedBuyer' => $this->verified_buyer,
        ];
    }
}
