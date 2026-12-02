<?php

namespace Tests\Feature;

use App\Models\Order;
use App\Models\Review;
use Database\Seeders\DemoDataSeeder;
use Database\Seeders\ProductSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_health_endpoint_returns_ok(): void
    {
        $this->getJson('/api/health')
            ->assertOk()
            ->assertExactJson(['status' => 'ok']);
    }

    public function test_products_endpoint_returns_seeded_products(): void
    {
        $this->seed(ProductSeeder::class);

        $this->getJson('/api/products')
            ->assertOk()
            ->assertJsonCount(2)
            ->assertJsonStructure([
                '*' => [
                    'id',
                    'name',
                    'tag',
                    'price',
                    'normalPrice',
                    'imageUrl',
                    'material',
                    'features',
                ],
            ])
            ->assertJsonPath('0.name', 'Spinning Box Premium')
            ->assertJsonPath('1.name', 'Spinning Box Lite');
    }

    public function test_orders_endpoint_starts_empty(): void
    {
        $this->getJson('/api/orders')
            ->assertOk()
            ->assertExactJson([]);
    }

    public function test_config_endpoint_matches_frontend_contract(): void
    {
        $this->getJson('/api/config')
            ->assertOk()
            ->assertJsonStructure([
                'moments',
                'couriers' => [['id', 'name', 'est', 'price']],
                'statuses',
                'defaultPhotos',
                'promoExpiry',
                'studio' => ['city', 'workshop', 'whatsapp', 'hours'],
                'defaultOrderId',
                'defaultShipping' => ['name', 'phone', 'street', 'benchmark', 'province', 'city'],
                'cardPrice',
                'paymentMethods',
                'productionSpeeds' => [['id', 'label', 'cost']],
                'grafirOptions' => [['id', 'label', 'cost']],
            ])
            ->assertJsonCount(7, 'moments')
            ->assertJsonCount(3, 'couriers')
            ->assertJsonCount(11, 'statuses')
            ->assertJsonCount(16, 'defaultPhotos')
            ->assertJsonCount(3, 'paymentMethods')
            ->assertJsonCount(2, 'productionSpeeds')
            ->assertJsonCount(2, 'grafirOptions')
            ->assertJsonPath('studio.city', 'Jakarta')
            ->assertJsonPath('defaultOrderId', 'KSG-0143');
    }

    public function test_orders_endpoint_rejects_invalid_payload(): void
    {
        $this->postJson('/api/orders', [])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'phone', 'address', 'product']);
    }

    public function test_reviews_endpoint_rejects_unknown_order(): void
    {
        $this->postJson('/api/reviews', [
            'orderId' => 'KSG-TIDAK-ADA',
            'userName' => 'Tester',
            'productName' => 'Spinning Box Premium',
            'rating' => 5,
            'comment' => 'Ulasan uji validasi.',
        ])->assertUnprocessable()->assertJsonValidationErrors(['orderId']);
    }

    public function test_login_endpoint_rejects_unknown_role(): void
    {
        $this->postJson('/api/auth/login', [
            'role' => 'owner',
            'name' => 'Tester',
            'email' => 'tester@example.com',
        ])->assertUnprocessable()->assertJsonValidationErrors(['role']);
    }

    public function test_demo_reviews_reference_existing_orders(): void
    {
        $this->seed(DemoDataSeeder::class);

        Review::allData()->each(function (array $review) {
            if (empty($review['orderId'])) {
                return;
            }

            $this->assertNotNull(
                Order::find($review['orderId']),
                "Review {$review['id']} merujuk order {$review['orderId']} yang tidak ada.",
            );
        });
    }
}
