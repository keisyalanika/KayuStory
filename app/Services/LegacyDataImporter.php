<?php

namespace App\Services;

use App\Models\AppSession;
use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class LegacyDataImporter
{
    public function importProducts(): int
    {
        $products = $this->load('products.json');

        DB::transaction(function () use ($products): void {
            foreach ($products as $data) {
                if (! isset($data['id'])) {
                    continue;
                }

                $product = Product::find((int) $data['id']) ?? new Product;
                $product->id = (int) $data['id'];
                $product->fill([
                    'name' => $data['name'] ?? '',
                    'title_formatted' => $data['titleFormatted'] ?? null,
                    'badge' => $data['badge'] ?? null,
                    'tag' => $data['tag'] ?? null,
                    'description' => $data['desc'] ?? null,
                    'price' => (int) ($data['price'] ?? 0),
                    'normal_price' => (int) ($data['normalPrice'] ?? 0),
                    'image_url' => $data['imageUrl'] ?? null,
                    'lineup_url' => $data['lineupUrl'] ?? null,
                    'material' => $data['material'] ?? null,
                    'capacity' => $data['capacity'] ?? null,
                    'charger' => $data['charger'] ?? null,
                    'lead_time' => $data['leadTime'] ?? null,
                    'data' => $data,
                ]);
                $product->save();

                $product->features()->delete();
                foreach (array_values($data['features'] ?? []) as $index => $feature) {
                    $product->features()->create([
                        'label' => (string) $feature,
                        'sort_order' => $index,
                    ]);
                }

                $product->colors()->delete();
                foreach (array_values($data['colors'] ?? []) as $index => $color) {
                    if (! is_array($color)) {
                        $color = ['id' => (string) $color];
                    }

                    $product->colors()->create([
                        'code' => (string) ($color['id'] ?? $color['name'] ?? ''),
                        'name' => (string) ($color['name'] ?? $color['id'] ?? ''),
                        'label' => $color['label'] ?? null,
                        'hex' => (string) ($color['hex'] ?? '#7A593B'),
                        'border_hex' => $color['borderHex'] ?? null,
                        'tone' => $color['tone'] ?? null,
                        'description' => $color['desc'] ?? null,
                        'image_url' => $color['img'] ?? null,
                        'sort_order' => $index,
                    ]);
                }
            }
        });

        return count($products);
    }

    public function importOrders(): int
    {
        $orders = $this->load('orders.json');
        $productIds = Product::query()->pluck('id', 'name');

        DB::transaction(function () use ($orders, $productIds): void {
            foreach ($orders as $data) {
                if (! isset($data['id'])) {
                    continue;
                }

                $orderedAt = $this->parseDate($data['date'] ?? null);
                $productName = $data['product'] ?? null;

                $order = Order::find((string) $data['id']) ?? new Order;
                $order->id = (string) $data['id'];
                $order->fill([
                    'product_id' => $productName ? $productIds->get($productName) : null,
                    'customer_name' => $data['name'] ?? '',
                    'phone' => $data['phone'] ?? null,
                    'address' => $data['address'] ?? null,
                    'street' => $data['street'] ?? null,
                    'benchmark' => $data['benchmark'] ?? null,
                    'province' => $data['province'] ?? null,
                    'city' => $data['city'] ?? null,
                    'district' => $data['district'] ?? null,
                    'subdistrict' => $data['subdistrict'] ?? null,
                    'postal_code' => $data['postalCode'] ?? null,
                    'courier_note' => $data['courierNote'] ?? null,
                    'product_name' => $productName,
                    'variant_color' => $data['variantColor'] ?? null,
                    'moment' => $data['moment'] ?? null,
                    'custom_text' => $data['customText'] ?? null,
                    'production_speed' => $data['productionSpeed'] ?? null,
                    'production_speed_cost' => (int) ($data['productionSpeedCost'] ?? 0),
                    'grafir_option' => $data['grafirOption'] ?? null,
                    'grafir_cost' => (int) ($data['grafirCost'] ?? 0),
                    'has_card' => (bool) ($data['card'] ?? false),
                    'card_message' => $data['cardMsg'] ?? null,
                    'price' => (int) ($data['price'] ?? 0),
                    'ongkir' => (int) ($data['ongkir'] ?? 0),
                    'courier' => $data['courier'] ?? null,
                    'total' => (int) ($data['total'] ?? 0),
                    'status' => $data['status'] ?? null,
                    'ordered_at' => $orderedAt,
                    'photo_url' => $data['photoUrl'] ?? null,
                    'draft_url' => $data['draftUrl'] ?? null,
                    'payment_method' => $data['paymentMethod'] ?? null,
                    'drive_folder' => $data['driveFolder'] ?? null,
                    'sheet_row' => isset($data['sheetRow']) ? (int) $data['sheetRow'] : null,
                    'has_reviewed' => (bool) ($data['hasReviewed'] ?? false),
                    'resi' => $data['resi'] ?? null,
                    'data' => $data,
                ]);
                $order->save();

                $order->photos()->delete();
                foreach (array_values($data['photos'] ?? []) as $index => $photo) {
                    $order->photos()->create([
                        'path' => (string) $photo,
                        'sort_order' => $index,
                    ]);
                }

                $order->logs()->delete();
                foreach (array_values($data['logs'] ?? []) as $log) {
                    $order->logs()->create([
                        'lane' => $log['lane'] ?? 'Sistem Website',
                        'message' => $log['message'] ?? '',
                        'logged_at' => $this->parseLogDate($log['time'] ?? null, $orderedAt),
                    ]);
                }

                $order->revisionNotes()->delete();
                foreach (array_values($data['revisionNotes'] ?? []) as $note) {
                    $order->revisionNotes()->create(['note' => (string) $note]);
                }
            }
        });

        return count($orders);
    }

    public function importReviews(): int
    {
        $reviews = $this->load('reviews.json');
        $productIds = Product::query()->pluck('id', 'name');

        DB::transaction(function () use ($reviews, $productIds): void {
            foreach ($reviews as $data) {
                if (! isset($data['id'])) {
                    continue;
                }

                $productName = $data['productName'] ?? null;

                $review = Review::find((string) $data['id']) ?? new Review;
                $review->id = (string) $data['id'];
                $review->fill([
                    'order_id' => $data['orderId'] ?? null,
                    'product_id' => $productName ? $productIds->get($productName) : null,
                    'user_name' => $data['userName'] ?? 'Pelanggan Terverifikasi',
                    'product_name' => $productName,
                    'rating' => (int) ($data['rating'] ?? 5),
                    'reviewed_at' => $this->parseDate($data['date'] ?? null),
                    'comment' => $data['comment'] ?? '',
                    'photo_url' => $data['photoUrl'] ?? null,
                    'verified_buyer' => (bool) ($data['verifiedBuyer'] ?? true),
                    'data' => $data,
                ]);
                $review->save();
            }
        });

        return count($reviews);
    }

    public function importCurrentSession(): bool
    {
        $session = AppSession::find('current');

        if (! $session || ! is_array($session->user)) {
            return false;
        }

        $session->fill([
            'role' => $session->user['role'] ?? null,
            'name' => $session->user['name'] ?? null,
            'email' => $session->user['email'] ?? null,
            'order_id' => $session->user['orderId'] ?? null,
        ]);
        $session->save();

        return true;
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function load(string $file): array
    {
        $path = database_path('data/'.$file);

        if (! is_file($path)) {
            return [];
        }

        return json_decode((string) file_get_contents($path), true) ?: [];
    }

    private function parseDate(?string $value): ?Carbon
    {
        if (! $value) {
            return null;
        }

        try {
            return Carbon::parse($value)->startOfDay();
        } catch (\Throwable) {
            return null;
        }
    }

    private function parseLogDate(?string $value, ?Carbon $orderDate): ?Carbon
    {
        if (! $value) {
            return $orderDate;
        }

        if (str_starts_with($value, 'Hari ini ')) {
            $time = substr($value, strlen('Hari ini '));
            $date = $orderDate?->format('Y-m-d') ?? now()->format('Y-m-d');

            try {
                return Carbon::parse($date.' '.$time);
            } catch (\Throwable) {
                return $orderDate;
            }
        }

        try {
            return Carbon::parse($value);
        } catch (\Throwable) {
            return $orderDate;
        }
    }
}
