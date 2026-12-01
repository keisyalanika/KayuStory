<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\Review;
use Illuminate\Database\Seeder;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        Order::query()->delete();
        Review::query()->delete();

        $orders = $this->load('orders.json');
        $reviews = $this->load('reviews.json');

        foreach ($orders as $order) {
            if (! isset($order['id'])) {
                continue;
            }

            Order::create(['id' => $order['id'], 'data' => $order]);
        }

        foreach ($reviews as $review) {
            if (! isset($review['id'])) {
                continue;
            }

            Review::create([
                'id' => $review['id'],
                'order_id' => $review['orderId'] ?? null,
                'data' => $review,
            ]);
        }
    }

    private function load(string $file): array
    {
        $path = database_path('data/'.$file);

        if (! is_file($path)) {
            return [];
        }

        return json_decode((string) file_get_contents($path), true) ?: [];
    }
}
