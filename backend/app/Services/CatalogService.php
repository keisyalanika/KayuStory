<?php

namespace App\Services;

use App\Models\Product;
use App\Models\Review;
use Illuminate\Support\Collection;

class CatalogService
{
    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function products(): Collection
    {
        return Product::query()
            ->orderBy('id')
            ->get()
            ->map(fn (Product $product): array => $product->data)
            ->values();
    }

    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function reviews(): Collection
    {
        return Review::allData();
    }

    /**
     * @return array<string, mixed>
     */
    public function storefrontConfig(): array
    {
        return [
            'moments' => config('kayustory.moments', []),
            'couriers' => config('kayustory.couriers', []),
            'statuses' => config('kayustory.statuses', []),
            'defaultPhotos' => config('kayustory.default_photos', []),
            'promoExpiry' => config('kayustory.promo_expiry'),
            'studio' => config('kayustory.studio', []),
            'defaultOrderId' => config('kayustory.default_order_id'),
            'defaultShipping' => config('kayustory.default_shipping', []),
            'cardPrice' => config('kayustory.card_price', 0),
            'paymentMethods' => config('kayustory.payment_methods', []),
            'productionSpeeds' => config('kayustory.production_speeds', []),
            'grafirOptions' => config('kayustory.grafir_options', []),
        ];
    }
}
