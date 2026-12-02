<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Collection;

class Order extends Model
{
    protected $keyType = 'string';

    public $incrementing = false;

    protected $fillable = [
        'id',
        'product_id',
        'customer_name',
        'phone',
        'address',
        'street',
        'benchmark',
        'province',
        'city',
        'district',
        'subdistrict',
        'postal_code',
        'courier_note',
        'product_name',
        'variant_color',
        'moment',
        'custom_text',
        'production_speed',
        'production_speed_cost',
        'grafir_option',
        'grafir_cost',
        'has_card',
        'card_message',
        'price',
        'ongkir',
        'courier',
        'total',
        'status',
        'ordered_at',
        'photo_url',
        'draft_url',
        'payment_method',
        'drive_folder',
        'sheet_row',
        'has_reviewed',
        'resi',
        'data',
    ];

    protected $casts = [
        'product_id' => 'integer',
        'production_speed_cost' => 'integer',
        'grafir_cost' => 'integer',
        'has_card' => 'boolean',
        'price' => 'integer',
        'ongkir' => 'integer',
        'total' => 'integer',
        'ordered_at' => 'date',
        'sheet_row' => 'integer',
        'has_reviewed' => 'boolean',
        'data' => 'array',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function photos(): HasMany
    {
        return $this->hasMany(OrderPhoto::class)->orderBy('sort_order');
    }

    public function logs(): HasMany
    {
        return $this->hasMany(OrderLog::class)->orderBy('logged_at');
    }

    public function revisionNotes(): HasMany
    {
        return $this->hasMany(OrderRevisionNote::class)->orderBy('created_at');
    }

    public function review(): HasOne
    {
        return $this->hasOne(Review::class, 'order_id');
    }

    /**
     * @return Collection<int, array<string, mixed>>
     */
    public static function allData(): Collection
    {
        return static::query()
            ->with(['photos', 'logs', 'revisionNotes'])
            ->orderByDesc('id')
            ->get()
            ->map(fn (self $order): array => $order->toLegacyArray())
            ->values();
    }

    /**
     * @return array<string, mixed>
     */
    public function toLegacyArray(): array
    {
        $date = $this->ordered_at
            ? $this->ordered_at->day.' '.$this->ordered_at->translatedFormat('M Y')
            : '';

        return [
            'id' => $this->id,
            'name' => $this->customer_name,
            'phone' => $this->phone,
            'address' => $this->address,
            'street' => $this->street,
            'benchmark' => $this->benchmark,
            'province' => $this->province,
            'city' => $this->city,
            'district' => $this->district,
            'subdistrict' => $this->subdistrict,
            'postalCode' => $this->postal_code,
            'courierNote' => $this->courier_note,
            'product' => $this->product_name,
            'variantColor' => $this->variant_color,
            'moment' => $this->moment,
            'customText' => $this->custom_text,
            'productionSpeed' => $this->production_speed,
            'productionSpeedCost' => $this->production_speed_cost,
            'grafirOption' => $this->grafir_option,
            'grafirCost' => $this->grafir_cost,
            'card' => $this->has_card,
            'cardMsg' => $this->card_message,
            'price' => $this->price,
            'ongkir' => $this->ongkir,
            'courier' => $this->courier,
            'total' => $this->total,
            'status' => $this->status,
            'date' => $date,
            'photoUrl' => $this->photo_url,
            'draftUrl' => $this->draft_url,
            'photos' => $this->photos->pluck('path')->all(),
            'paymentMethod' => $this->payment_method,
            'driveFolder' => $this->drive_folder,
            'sheetRow' => $this->sheet_row,
            'revisionNotes' => $this->revisionNotes->pluck('note')->all(),
            'hasReviewed' => $this->has_reviewed,
            'resi' => $this->resi,
            'logs' => $this->logs->map(fn (OrderLog $log): array => [
                'time' => $log->logged_at?->format('d M Y H:i') ?? '',
                'lane' => $log->lane,
                'message' => $log->message,
            ])->all(),
        ];
    }
}
