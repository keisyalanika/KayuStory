<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Review;
use Carbon\Carbon;
use Illuminate\Support\Str;

class ReviewService
{
    /**
     * @param  array<string, mixed>  $input
     * @return array<string, mixed>
     */
    public function create(array $input): array
    {
        $now = Carbon::now();

        $review = [
            'id' => 'REV-'.strtoupper(Str::random(4)),
            'orderId' => $input['orderId'] ?? null,
            'userName' => $input['userName'] ?? 'Pelanggan Terverifikasi',
            'productName' => $input['productName'] ?? '',
            'rating' => (int) ($input['rating'] ?? 5),
            'date' => $now->day.' '.$now->translatedFormat('M Y'),
            'comment' => $input['comment'] ?? '',
            'photoUrl' => $input['photoUrl'] ?? null,
            'verifiedBuyer' => true,
        ];

        Review::create([
            'id' => $review['id'],
            'order_id' => $review['orderId'],
            'data' => $review,
        ]);

        if (! empty($review['orderId'])) {
            $order = Order::find($review['orderId']);

            if ($order) {
                $payload = $order->data;
                $payload['hasReviewed'] = true;
                $order->data = $payload;
                $order->save();
            }
        }

        return $review;
    }
}
