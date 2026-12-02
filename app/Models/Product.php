<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    protected $keyType = 'int';

    public $incrementing = false;

    protected $fillable = [
        'id',
        'name',
        'title_formatted',
        'badge',
        'tag',
        'description',
        'price',
        'normal_price',
        'image_url',
        'lineup_url',
        'material',
        'capacity',
        'charger',
        'lead_time',
        'data',
    ];

    protected $casts = [
        'price' => 'integer',
        'normal_price' => 'integer',
        'data' => 'array',
    ];

    public function features(): HasMany
    {
        return $this->hasMany(ProductFeature::class)->orderBy('sort_order');
    }

    public function colors(): HasMany
    {
        return $this->hasMany(ProductColor::class)->orderBy('sort_order');
    }

    /**
     * @return array<string, mixed>
     */
    public function toLegacyArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'titleFormatted' => $this->title_formatted,
            'badge' => $this->badge,
            'tag' => $this->tag,
            'desc' => $this->description,
            'price' => $this->price,
            'normalPrice' => $this->normal_price,
            'imageUrl' => $this->image_url,
            'lineupUrl' => $this->lineup_url,
            'material' => $this->material,
            'capacity' => $this->capacity,
            'charger' => $this->charger,
            'leadTime' => $this->lead_time,
            'features' => $this->features->pluck('label')->all(),
            'colors' => $this->colors->map(fn (ProductColor $color): array => [
                'id' => $color->code,
                'name' => $color->name,
                'label' => $color->label,
                'hex' => $color->hex,
                'borderHex' => $color->border_hex,
                'tone' => $color->tone,
                'desc' => $color->description,
                'img' => $color->image_url,
            ])->all(),
        ];
    }
}
