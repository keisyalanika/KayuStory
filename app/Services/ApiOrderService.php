<?php

namespace App\Services;

use App\Repositories\Contracts\OrderRepositoryInterface;
use App\Repositories\Contracts\ProductRepositoryInterface;
use App\Repositories\Contracts\ReviewRepositoryInterface;
use Carbon\Carbon;
use Database\Seeders\DemoDataSeeder;
use Illuminate\Support\Collection;

class ApiOrderService
{
    public function __construct(
        private readonly OrderRepositoryInterface $orders,
        private readonly ProductRepositoryInterface $products,
        private readonly ReviewRepositoryInterface $reviews,
    ) {}

    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function all(): Collection
    {
        return $this->orders->allData();
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public function create(array $data): array
    {
        $id = $this->orders->nextId();
        $attributes = $this->attributes($data, $id);
        $photos = $this->photos($data);
        $logs = $this->logs($data['logs'] ?? [], $attributes['ordered_at'], true);
        $notes = array_values($data['revisionNotes'] ?? []);

        return $this->orders->create($attributes, $photos, $logs, $notes)->toLegacyArray();
    }

    /**
     * @param  array<int, array<string, mixed>>  $orders
     * @return Collection<int, array<string, mixed>>
     */
    public function replace(array $orders): Collection
    {
        $this->orders->deleteAll();

        foreach ($orders as $order) {
            if (! is_array($order)) {
                continue;
            }

            $id = (string) ($order['id'] ?? $this->orders->nextId());
            $attributes = $this->attributes($order, $id);
            $photos = $this->photos($order);
            $logs = $this->logs($order['logs'] ?? [], $attributes['ordered_at'], false);
            $notes = array_values($order['revisionNotes'] ?? []);

            $this->orders->create($attributes, $photos, $logs, $notes);
        }

        return $this->orders->allData();
    }

    /**
     * @return array{orders: Collection<int, array<string, mixed>>, reviews: Collection<int, array<string, mixed>>}
     */
    public function reset(): array
    {
        app(DemoDataSeeder::class)->run();

        return [
            'orders' => $this->orders->allData(),
            'reviews' => $this->reviews->allData(),
        ];
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function attributes(array $data, string $id): array
    {
        $productName = (string) ($data['product'] ?? '');
        $product = $productName !== '' ? $this->products->findByName($productName) : null;

        $price = (int) ($data['price'] ?? $product?->price ?? 0);
        $grafirCost = (int) ($data['grafirCost'] ?? 0);
        $speedCost = (int) ($data['productionSpeedCost'] ?? 0);
        $ongkir = (int) ($data['ongkir'] ?? 0);
        $card = (bool) ($data['card'] ?? false);
        $cardCost = $card ? (int) config('kayustory.card_price', 0) : 0;
        $total = isset($data['total'])
            ? (int) $data['total']
            : $price + $grafirCost + $speedCost + $ongkir + $cardCost;

        $orderedAt = $this->parseDate($data['date'] ?? null) ?? Carbon::now()->startOfDay();

        return [
            'id' => $id,
            'product_id' => $product?->id,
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
            'production_speed_cost' => $speedCost,
            'grafir_option' => $data['grafirOption'] ?? null,
            'grafir_cost' => $grafirCost,
            'has_card' => $card,
            'card_message' => $data['cardMsg'] ?? null,
            'price' => $price,
            'ongkir' => $ongkir,
            'courier' => $data['courier'] ?? null,
            'total' => $total,
            'status' => $data['status'] ?? 'Menunggu Bayar',
            'ordered_at' => $orderedAt->toDateString(),
            'photo_url' => $data['photoUrl'] ?? null,
            'draft_url' => $data['draftUrl'] ?? null,
            'payment_method' => $data['paymentMethod'] ?? 'QRIS',
            'drive_folder' => $data['driveFolder'] ?? '/'.$id.'/16-foto-upload/',
            'sheet_row' => isset($data['sheetRow']) ? (int) $data['sheetRow'] : (int) str_replace('KSG-', '', $id),
            'has_reviewed' => (bool) ($data['hasReviewed'] ?? false),
            'resi' => $data['resi'] ?? null,
        ];
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<int, string>
     */
    private function photos(array $data): array
    {
        if (! empty($data['photos']) && is_array($data['photos'])) {
            return array_values(array_map('strval', $data['photos']));
        }

        if (! empty($data['photoUrl'])) {
            return [(string) $data['photoUrl']];
        }

        return config('kayustory.default_photos', []);
    }

    /**
     * @param  array<int, array<string, mixed>>  $logs
     * @return array<int, array<string, mixed>>
     */
    private function logs(array $logs, string $orderedAt, bool $generate): array
    {
        if ($logs !== []) {
            return array_map(fn (array $log): array => [
                'lane' => $log['lane'] ?? 'Sistem Website',
                'message' => $log['message'] ?? '',
                'logged_at' => $this->parseLogDate($log['time'] ?? null, $orderedAt),
            ], $logs);
        }

        if (! $generate) {
            return [];
        }

        return [
            [
                'lane' => 'Pelanggan',
                'message' => 'Membuat pesanan.',
                'logged_at' => now(),
            ],
            [
                'lane' => 'Sistem Website',
                'message' => 'Pesanan dibuat melalui REST API.',
                'logged_at' => now(),
            ],
        ];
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

    private function parseLogDate(?string $value, ?string $orderedAt): ?Carbon
    {
        if (! $value) {
            return now();
        }

        if (str_starts_with($value, 'Hari ini ')) {
            $value = ($orderedAt ?: now()->toDateString()).' '.substr($value, strlen('Hari ini '));
        }

        try {
            return Carbon::parse($value);
        } catch (\Throwable) {
            return now();
        }
    }
}
