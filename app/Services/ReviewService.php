<?php

namespace App\Services;

use App\Repositories\Contracts\OrderRepositoryInterface;
use App\Repositories\Contracts\ProductRepositoryInterface;
use App\Repositories\Contracts\ReviewRepositoryInterface;
use Illuminate\Support\Str;

class ReviewService
{
    public function __construct(
        private readonly ReviewRepositoryInterface $reviews,
        private readonly OrderRepositoryInterface $orders,
        private readonly ProductRepositoryInterface $products,
    ) {}

    /**
     * @param  array<string, mixed>  $input
     * @return array<string, mixed>
     */
    public function create(array $input): array
    {
        $productName = $input['productName'] ?? '';
        $product = $productName !== '' ? $this->products->findByName($productName) : null;

        $review = $this->reviews->create([
            'id' => 'REV-'.strtoupper(Str::random(4)),
            'order_id' => $input['orderId'] ?? null,
            'product_id' => $product?->id,
            'user_name' => $input['userName'] ?? 'Pelanggan Terverifikasi',
            'product_name' => $productName,
            'rating' => (int) ($input['rating'] ?? 5),
            'reviewed_at' => now()->toDateString(),
            'comment' => $input['comment'] ?? '',
            'photo_url' => $input['photoUrl'] ?? null,
            'verified_buyer' => true,
        ]);

        if (! empty($input['orderId'])) {
            $this->orders->update((string) $input['orderId'], ['has_reviewed' => true]);
        }

        return $review->toLegacyArray();
    }
}
