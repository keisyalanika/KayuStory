<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ReplaceOrdersRequest;
use App\Http\Requests\StoreOrderRequest;
use App\Models\Order;
use App\Models\Review;
use Carbon\Carbon;
use Database\Seeders\DemoDataSeeder;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Order::allData());
    }

    public function store(StoreOrderRequest $request): JsonResponse
    {
        $data = $request->all();

        $nextNum = Order::count() + 144;
        $id = 'KSG-0'.$nextNum;

        $grafirCost = (int) ($data['grafirCost'] ?? 0);
        $speedCost = (int) ($data['productionSpeedCost'] ?? 0);
        $cardCost = ! empty($data['card']) ? (int) config('kayustory.card_price', 0) : 0;
        $price = (int) ($data['price'] ?? 0);
        $ongkir = (int) ($data['ongkir'] ?? 0);
        $total = $price + $grafirCost + $speedCost + $ongkir + $cardCost;

        $now = Carbon::now();
        $dateStr = $now->day.' '.$now->translatedFormat('M Y');
        $timeStr = $now->format('G:i');

        $photos = $data['photos']
            ?? (! empty($data['photoUrl']) ? [$data['photoUrl']] : config('kayustory.default_photos'));

        $order = [
            'id' => $id,
            'name' => $data['name'] ?? '',
            'phone' => $data['phone'] ?? '',
            'address' => $data['address'] ?? '',
            'street' => $data['street'] ?? null,
            'benchmark' => $data['benchmark'] ?? null,
            'province' => $data['province'] ?? null,
            'city' => $data['city'] ?? null,
            'district' => $data['district'] ?? null,
            'subdistrict' => $data['subdistrict'] ?? null,
            'postalCode' => $data['postalCode'] ?? null,
            'courierNote' => $data['courierNote'] ?? null,
            'product' => $data['product'] ?? '',
            'variantColor' => $data['variantColor'] ?? null,
            'moment' => $data['moment'] ?? '',
            'customText' => $data['customText'] ?? '',
            'productionSpeed' => $data['productionSpeed'] ?? 'Normal 5–8 hari',
            'productionSpeedCost' => $speedCost,
            'grafirOption' => $data['grafirOption'] ?? 'Tanpa Grafir / Polos',
            'grafirCost' => $grafirCost,
            'card' => (bool) ($data['card'] ?? false),
            'cardMsg' => $data['cardMsg'] ?? null,
            'price' => $price,
            'ongkir' => $ongkir,
            'courier' => $data['courier'] ?? '',
            'total' => $total,
            'status' => 'Menunggu Bayar',
            'date' => $dateStr,
            'photoUrl' => $data['photoUrl'] ?? ($photos[0] ?? ''),
            'photos' => $photos,
            'paymentMethod' => $data['paymentMethod'] ?? 'QRIS',
            'driveFolder' => '/'.$id.'/16-foto-upload/',
            'sheetRow' => $nextNum,
            'revisionNotes' => [],
            'logs' => [
                [
                    'time' => $dateStr.' '.$timeStr,
                    'lane' => 'Pelanggan',
                    'message' => 'Membuat pesanan '.($data['product'] ?? '')
                        .' ('.($data['productionSpeed'] ?? 'Normal 5–8 hari')
                        .($grafirCost > 0 ? ', Tambah Grafir Laser' : '').')',
                ],
                [
                    'time' => $dateStr.' '.$timeStr,
                    'lane' => 'Sistem Website',
                    'message' => 'Hitung produk Rp'.number_format($price, 0, ',', '.')
                        .($speedCost > 0 ? ' + Express Rp'.number_format($speedCost, 0, ',', '.') : '')
                        .($grafirCost > 0 ? ' + Grafir Rp'.number_format($grafirCost, 0, ',', '.') : '')
                        .' + ongkir Rp'.number_format($ongkir, 0, ',', '.').' & generate kode '.$id,
                ],
            ],
        ];

        Order::create(['id' => $id, 'data' => $order]);

        return response()->json($order, 201);
    }

    public function replace(ReplaceOrdersRequest $request): JsonResponse
    {
        $orders = $request->input('orders', []);

        DB::transaction(function () use ($orders) {
            Order::query()->delete();

            foreach ($orders as $order) {
                if (! is_array($order)) {
                    continue;
                }

                $id = $order['id'] ?? 'KSG-'.now()->timestamp.random_int(100, 999);
                Order::create(['id' => $id, 'data' => $order]);
            }
        });

        return response()->json(Order::allData());
    }

    public function reset(): JsonResponse
    {
        app(DemoDataSeeder::class)->run();

        return response()->json([
            'orders' => Order::allData(),
            'reviews' => Review::allData(),
        ]);
    }
}
