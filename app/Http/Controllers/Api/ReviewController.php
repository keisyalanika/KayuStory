<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReviewRequest;
use App\Models\Order;
use App\Models\Review;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class ReviewController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Review::allData());
    }

    public function store(StoreReviewRequest $request): JsonResponse
    {
        $data = $request->all();
        $now = Carbon::now();

        $review = [
            'id' => 'REV-'.strtoupper(Str::random(4)),
            'orderId' => $data['orderId'] ?? null,
            'userName' => $data['userName'] ?? 'Pelanggan Terverifikasi',
            'productName' => $data['productName'] ?? '',
            'rating' => (int) ($data['rating'] ?? 5),
            'date' => $now->day.' '.$now->translatedFormat('M Y'),
            'comment' => $data['comment'] ?? '',
            'photoUrl' => $data['photoUrl'] ?? null,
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

        return response()->json([
            'review' => $review,
            'reviews' => Review::allData(),
            'orders' => Order::allData(),
        ], 201);
    }
}
