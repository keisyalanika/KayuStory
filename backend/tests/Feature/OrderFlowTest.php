<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class OrderFlowTest extends TestCase
{
    use RefreshDatabase;

    public function test_customer_can_order_pay_and_review(): void
    {
        $created = $this->postJson('/api/orders', [
            'name' => 'Keisya Lanika',
            'phone' => '081234567890',
            'address' => 'Jl. Soekarno Hatta No. 45, Kota Malang',
            'street' => 'Jl. Soekarno Hatta No. 45',
            'benchmark' => 'Pagar hitam kayu',
            'province' => 'Jawa Timur',
            'city' => 'Kota Malang',
            'district' => 'Lowokwaru',
            'subdistrict' => 'Jatimulyo',
            'postalCode' => '65141',
            'courierNote' => 'Fragile',
            'product' => 'Spinning Box Premium',
            'variantColor' => 'Pine Wood',
            'moment' => 'Wisuda',
            'customText' => 'us ♡ thank you, 2025',
            'productionSpeed' => 'Normal 5–8 hari',
            'productionSpeedCost' => 0,
            'grafirOption' => 'Tambah Grafir (+Rp50.000)',
            'grafirCost' => 50000,
            'card' => true,
            'cardMsg' => 'Selamat wisuda!',
            'price' => 279000,
            'ongkir' => 18000,
            'courier' => 'JNE REG',
            'photoUrl' => '/spinning-box-pine-premium.jpg',
            'photos' => ['/spinning-box-pine-premium.jpg'],
            'paymentMethod' => 'QRIS',
        ])->assertCreated();

        $order = $created->json();
        $this->assertSame('Menunggu Bayar', $order['status']);
        $this->assertSame(357000, $order['total']);
        $this->assertTrue($order['card']);

        $paidOrder = array_merge($order, ['status' => 'Lunas']);

        $this->putJson('/api/orders', ['orders' => [$paidOrder]])
            ->assertOk()
            ->assertJsonPath('0.status', 'Lunas');

        $this->postJson('/api/reviews', [
            'orderId' => $order['id'],
            'userName' => 'Keisya Lanika',
            'productName' => 'Spinning Box Premium',
            'rating' => 5,
            'comment' => 'Hasil ukiran rapi dan lampu LED hangat.',
        ])->assertCreated()
            ->assertJsonPath('review.orderId', $order['id'])
            ->assertJsonPath('orders.0.hasReviewed', true);
    }
}
