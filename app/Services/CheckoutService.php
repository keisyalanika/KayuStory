<?php

namespace App\Services;

use App\Repositories\Contracts\OrderRepositoryInterface;
use App\Repositories\Contracts\ProductRepositoryInterface;
use Carbon\Carbon;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Livewire\Features\SupportFileUploads\TemporaryUploadedFile;

class CheckoutService
{
    public function __construct(
        private readonly ProductRepositoryInterface $productRepository,
        private readonly OrderRepositoryInterface $orderRepository,
    ) {}

    /**
     * @param  array<string, mixed>  $input
     * @param  array<int, TemporaryUploadedFile>  $uploads
     * @return array<string, mixed>
     */
    public function create(array $input, array $uploads = []): array
    {
        $product = $this->productRepository->findModel($input['productId'] ?? 0);

        if (! $product) {
            throw ValidationException::withMessages([
                'selectedProduct' => 'Produk yang dipilih tidak ditemukan.',
            ]);
        }

        $isPremium = $product->id === 1;

        $speed = $this->findOption(config('kayustory.production_speeds', []), $input['productionSpeed'] ?? 'normal');
        $grafir = $this->findOption(config('kayustory.grafir_options', []), $input['grafirOption'] ?? 'tanpa');
        $courier = $this->findOption(config('kayustory.couriers', []), $input['courierId'] ?? '');

        if (! $courier) {
            throw ValidationException::withMessages([
                'selectedCourier' => 'Kurir yang dipilih tidak ditemukan.',
            ]);
        }

        $noGrafir = $this->findOption(config('kayustory.grafir_options', []), 'tanpa');
        $shipping = $input['shippingDetails'] ?? [];

        $price = $product->price;
        $speedCost = (int) $speed['cost'];
        $grafirCost = $isPremium ? (int) $grafir['cost'] : 0;
        $card = (bool) ($input['card'] ?? false);
        $cardCost = $card ? (int) config('kayustory.card_price', 0) : 0;
        $ongkir = (int) $courier['price'];
        $total = $price + $speedCost + $grafirCost + $ongkir + $cardCost;

        $id = $this->orderRepository->nextId();
        $photos = $this->storePhotos($uploads, $id);

        if ($photos === []) {
            $photos = config('kayustory.default_photos', []);
        }

        $now = Carbon::now();
        $fullAddress = sprintf(
            '%s, Kel. %s, Kec. %s, %s, %s %s (Patokan: %s)',
            $shipping['street'] ?? '',
            $shipping['subdistrict'] ?? '',
            $shipping['district'] ?? '',
            $shipping['city'] ?? '',
            $shipping['province'] ?? '',
            $shipping['postalCode'] ?? '',
            $shipping['benchmark'] ?? '',
        );

        $order = $this->orderRepository->create([
            'id' => $id,
            'product_id' => $product->id,
            'customer_name' => $shipping['name'] ?? '',
            'phone' => $shipping['phone'] ?? '',
            'address' => $fullAddress,
            'street' => $shipping['street'] ?? null,
            'benchmark' => $shipping['benchmark'] ?? null,
            'province' => $shipping['province'] ?? null,
            'city' => $shipping['city'] ?? null,
            'district' => $shipping['district'] ?? null,
            'subdistrict' => $shipping['subdistrict'] ?? null,
            'postal_code' => $shipping['postalCode'] ?? null,
            'courier_note' => $shipping['courierNote'] ?? null,
            'product_name' => $product->name,
            'variant_color' => str_contains($product->name, 'Lite')
                ? ($input['variantColor'] ?? 'Brown Oak')
                : 'Pine Wood',
            'moment' => $input['moment'] ?? '',
            'custom_text' => $isPremium && ($input['grafirOption'] ?? 'tanpa') !== 'tanpa'
                ? ($input['customText'] ?? '')
                : ($noGrafir['label'] ?? ''),
            'production_speed' => $speed['label'],
            'production_speed_cost' => $speedCost,
            'grafir_option' => $isPremium ? $grafir['label'] : ($noGrafir['label'] ?? ''),
            'grafir_cost' => $grafirCost,
            'has_card' => $card,
            'card_message' => $card ? ($input['cardMsg'] ?? null) : null,
            'price' => $price,
            'ongkir' => $ongkir,
            'courier' => $courier['name'],
            'total' => $total,
            'status' => 'Menunggu Bayar',
            'ordered_at' => $now->toDateString(),
            'photo_url' => $photos[0] ?? '',
            'draft_url' => null,
            'payment_method' => $input['paymentMethod'] ?? 'QRIS',
            'drive_folder' => '/'.$id.'/16-foto-upload/',
            'sheet_row' => (int) str_replace('KSG-', '', $id),
            'has_reviewed' => false,
            'resi' => null,
        ], $photos, [
            [
                'lane' => 'Pelanggan',
                'message' => 'Membuat pesanan '.$product->name
                    .' ('.$speed['label']
                    .($grafirCost > 0 ? ', Tambah Grafir Laser' : '').')',
                'logged_at' => $now,
            ],
            [
                'lane' => 'Sistem Website',
                'message' => 'Hitung produk Rp'.number_format($price, 0, ',', '.')
                    .($speedCost > 0 ? ' + Express Rp'.number_format($speedCost, 0, ',', '.') : '')
                    .($grafirCost > 0 ? ' + Grafir Rp'.number_format($grafirCost, 0, ',', '.') : '')
                    .' + ongkir Rp'.number_format($ongkir, 0, ',', '.').' & generate kode '.$id,
                'logged_at' => $now,
            ],
        ]);

        return $order->toLegacyArray();
    }

    /**
     * @param  array<int, TemporaryUploadedFile>  $uploads
     * @return array<int, string>
     */
    private function storePhotos(array $uploads, string $orderId): array
    {
        $photos = [];

        foreach ($uploads as $upload) {
            if (! $upload) {
                continue;
            }

            $path = $upload->store('orders/'.$orderId, 'public');

            if ($path) {
                $photos[] = Storage::disk('public')->url($path);
            }
        }

        return $photos;
    }

    /**
     * @param  array<int, array<string, mixed>>  $options
     * @return array<string, mixed>
     */
    private function findOption(array $options, string $id): array
    {
        foreach ($options as $option) {
            if (($option['id'] ?? null) === $id) {
                return $option;
            }
        }

        return $options[0] ?? ['id' => $id, 'label' => '', 'cost' => 0, 'price' => 0, 'name' => ''];
    }
}
