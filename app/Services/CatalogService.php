<?php

namespace App\Services;

use App\Repositories\Contracts\ProductRepositoryInterface;
use App\Repositories\Contracts\ReviewRepositoryInterface;
use Illuminate\Support\Collection;

class CatalogService
{
    public function __construct(
        private readonly ProductRepositoryInterface $productRepository,
        private readonly ReviewRepositoryInterface $reviewRepository,
    ) {}

    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function products(): Collection
    {
        return $this->productRepository->allData();
    }

    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function reviews(): Collection
    {
        return $this->reviewRepository->allData();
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
