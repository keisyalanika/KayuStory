<?php

namespace Tests\Feature;

use App\Livewire\Pages\Store;
use App\Models\Order;
use App\Models\Review;
use Database\Seeders\DemoDataSeeder;
use Database\Seeders\ProductSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Livewire\Livewire;
use Tests\TestCase;

class StorePageTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();

        $this->seed(ProductSeeder::class);
        $this->seed(DemoDataSeeder::class);
    }

    public function test_store_page_renders_order_wizard(): void
    {
        $this->get('/toko')
            ->assertOk()
            ->assertSeeText('Pilih Jenis Spinning Box')
            ->assertSeeText('Ringkasan Kado')
            ->assertSeeText('Spinning Box Premium')
            ->assertSeeText('Spinning Box Lite');
    }

    public function test_store_selects_product_from_query(): void
    {
        Livewire::withQueryParams(['product' => 2])
            ->test(Store::class)
            ->assertSet('selectedProductId', 2);
    }

    public function test_customer_can_create_order_and_confirm_payment(): void
    {
        Storage::fake('public');

        $component = Livewire::test(Store::class)
            ->set('shippingDetails.name', 'Tester Kayu')
            ->set('photoUploads', [UploadedFile::fake()->image('foto.jpg')])
            ->call('submitOrder')
            ->assertHasNoErrors()
            ->assertSet('wizardStep', 3);

        $order = Order::allData()->firstWhere('name', 'Tester Kayu');

        $this->assertNotNull($order);
        $this->assertSame('Menunggu Bayar', $order['status']);
        $this->assertSame(307000, $order['total']);
        $this->assertStringContainsString('/storage/orders/', $order['photoUrl']);

        $component->call('confirmPayment')->assertHasNoErrors();

        $paid = Order::find($order['id']);
        $this->assertSame('Lunas', $paid->data['status']);
    }

    public function test_customer_can_approve_draft_and_confirm_received(): void
    {
        $proofOrder = Order::allData()->firstWhere('status', 'Review Draft');
        $shippedOrder = Order::allData()->firstWhere('status', 'Dikirim');

        $this->assertNotNull($proofOrder);
        $this->assertNotNull($shippedOrder);

        Livewire::test(Store::class)
            ->call('openProof', $proofOrder['id'])
            ->call('approveDraft');

        $this->assertSame('Desain Disetujui', Order::find($proofOrder['id'])->data['status']);

        Livewire::test(Store::class)->call('markReceived', $shippedOrder['id']);

        $this->assertSame('Diterima', Order::find($shippedOrder['id'])->data['status']);
    }

    public function test_customer_can_review_delivered_order(): void
    {
        $order = Order::allData()->firstWhere('status', 'Diterima');

        if (! $order) {
            $this->markTestSkipped('Demo data does not contain a delivered order.');
        }

        Livewire::test(Store::class)
            ->call('openReview', $order['id'], $order['product'])
            ->set('reviewRating', 5)
            ->set('reviewComment', 'Ukiran rapi dan lampu hangat.')
            ->call('createReview')
            ->assertHasNoErrors();

        $this->assertTrue((bool) Order::find($order['id'])->data['hasReviewed']);
        $this->assertTrue(Review::allData()->contains(fn (array $review): bool => $review['comment'] === 'Ukiran rapi dan lampu hangat.'));
    }
}
