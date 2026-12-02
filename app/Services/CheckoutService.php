<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Product;
use Carbon\Carbon;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Livewire\Features\SupportFileUploads\TemporaryUploadedFile;

class CheckoutService
{
    /**
     * @param  array<string, mixed>  $input
     * @param  array<int, TemporaryUploadedFile>  $uploads
     * @return array<string, mixed>
     */
    public function create(array $input, array $uploads = []): array
    {
        $product = Product::find($input['productId'] ?? null);

        if (! $product) {
            throw ValidationException::withMessages([
                'selectedProduct' => 'Produk yang dipilih tidak ditemukan.',
            ]);
        }

        $productData = $product->data;
        $isPremium = (int) $productData['id'] === 1;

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

        $price = (int) $productData['price'];
        $speedCost = (int) $speed['cost'];
        $grafirCost = $isPremium ? (int) $grafir['cost'] : 0;
        $card = (bool) ($input['card'] ?? false);
        $cardCost = $card ? (int) config('kayustory.card_price', 0) : 0;
        $ongkir = (int) $courier['price'];
        $total = $price + $speedCost + $grafirCost + $ongkir + $cardCost;

        $id = $this->nextOrderId();
        $photos = $this->storePhotos($uploads, $id);

        if ($photos === []) {
            $photos = config('kayustory.default_photos', []);
        }

        $now = Carbon::now();
        $date = $now->day.' '.$now->translatedFormat('M Y');
        $time = $now->format('G:i');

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

        $order = [
            'id' => $id,
            'name' => $shipping['name'] ?? '',
            'phone' => $shipping['phone'] ?? '',
            'address' => $fullAddress,
            'street' => $shipping['street'] ?? null,
            'benchmark' => $shipping['benchmark'] ?? null,
            'province' => $shipping['province'] ?? null,
            'city' => $shipping['city'] ?? null,
            'district' => $shipping['district'] ?? null,
            'subdistrict' => $shipping['subdistrict'] ?? null,
            'postalCode' => $shipping['postalCode'] ?? null,
            'courierNote' => $shipping['courierNote'] ?? null,
            'product' => $productData['name'],
            'variantColor' => str_contains($productData['name'], 'Lite')
                ? ($input['variantColor'] ?? 'Brown Oak')
                : 'Pine Wood',
            'moment' => $input['moment'] ?? '',
            'customText' => $isPremium && ($input['grafirOption'] ?? 'tanpa') !== 'tanpa'
                ? ($input['customText'] ?? '')
                : ($noGrafir['label'] ?? ''),
            'productionSpeed' => $speed['label'],
            'productionSpeedCost' => $speedCost,
            'grafirOption' => $isPremium ? $grafir['label'] : ($noGrafir['label'] ?? ''),
            'grafirCost' => $grafirCost,
            'card' => $card,
            'cardMsg' => $card ? ($input['cardMsg'] ?? null) : null,
            'price' => $price,
            'ongkir' => $ongkir,
            'courier' => $courier['name'],
            'total' => $total,
            'status' => 'Menunggu Bayar',
            'date' => $date,
            'photoUrl' => $photos[0] ?? '',
            'photos' => $photos,
            'paymentMethod' => $input['paymentMethod'] ?? 'QRIS',
            'driveFolder' => '/'.$id.'/16-foto-upload/',
            'sheetRow' => (int) str_replace('KSG-', '', $id),
            'revisionNotes' => [],
            'hasReviewed' => false,
            'logs' => [
                [
                    'time' => $date.' '.$time,
                    'lane' => 'Pelanggan',
                    'message' => 'Membuat pesanan '.$productData['name']
                        .' ('.$speed['label']
                        .($grafirCost > 0 ? ', Tambah Grafir Laser' : '').')',
                ],
                [
                    'time' => $date.' '.$time,
                    'lane' => 'Sistem Website',
                    'message' => 'Hitung produk Rp'.number_format($price, 0, ',', '.')
                        .($speedCost > 0 ? ' + Express Rp'.number_format($speedCost, 0, ',', '.') : '')
                        .($grafirCost > 0 ? ' + Grafir Rp'.number_format($grafirCost, 0, ',', '.') : '')
                        .' + ongkir Rp'.number_format($ongkir, 0, ',', '.').' & generate kode '.$id,
                ],
            ],
        ];

        Order::create([
            'id' => $id,
            'data' => $order,
        ]);

        return $order;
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

        return $options[0] ?? ['id' => $id, 'label' => '', 'cost' => 0];
    }

    private function nextOrderId(): string
    {
        $max = Order::query()->pluck('id')->reduce(function (int $carry, string $id): int {
            if (preg_match('/^KSG-(\d+)$/', $id, $matches) === 1) {
                return max($carry, (int) $matches[1]);
            }

            return $carry;
        }, 143);

        do {
            $max++;
            $id = 'KSG-'.str_pad((string) $max, 4, '0', STR_PAD_LEFT);
        } while (Order::find($id) !== null);

        return $id;
    }
}
