<?php

namespace Tests\Feature;

use App\Livewire\Pages\Home;
use Database\Seeders\DemoDataSeeder;
use Database\Seeders\ProductSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Tests\TestCase;

class HomePageTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();

        $this->seed(ProductSeeder::class);
        $this->seed(DemoDataSeeder::class);
    }

    public function test_landing_page_renders_catalog_and_reviews(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSeeText('Putar Setiap Kenangan dalam Kilau Lampu Hangat.')
            ->assertSeeText('Pilihan Koleksi Spinning Box')
            ->assertSeeText('4 Varian Kayu & Warna Estetik')
            ->assertSeeText('Lacak Status Pesanan Kamu')
            ->assertSeeText('Spinning Box Premium')
            ->assertSeeText('Spinning Box Lite');
    }

    public function test_track_order_redirects_to_store_when_code_is_filled(): void
    {
        Livewire::test(Home::class)
            ->set('trackCode', 'KSG-0143')
            ->call('track')
            ->assertRedirect(route('store'));
    }

    public function test_track_order_stays_on_page_when_code_is_empty(): void
    {
        Livewire::test(Home::class)
            ->set('trackCode', '   ')
            ->call('track')
            ->assertNoRedirect();
    }
}
