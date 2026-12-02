<?php

namespace Tests\Feature;

use App\Livewire\Pages\Admin\Dashboard;
use App\Models\Order;
use Database\Seeders\DemoDataSeeder;
use Database\Seeders\ProductSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Tests\TestCase;

class AdminPageTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();

        $this->seed(ProductSeeder::class);
        $this->seed(DemoDataSeeder::class);
    }

    public function test_admin_dashboard_renders_overview(): void
    {
        $this->get('/admin')
            ->assertOk()
            ->assertSeeText('Dashboard Penjualan & Alur Kerja')
            ->assertSeeText('Total Pesanan')
            ->assertSeeText('Total Omset Penjualan');
    }

    public function test_admin_can_switch_modules(): void
    {
        Livewire::test(Dashboard::class)
            ->call('setModule', 'orders')
            ->assertSet('activeModule', 'orders')
            ->assertSeeText('Semua Pesanan Masuk')
            ->call('setModule', 'design')
            ->assertSeeText('Studio Desain Grafis')
            ->call('setModule', 'production')
            ->assertSeeText('Workshop Produksi & Pengemasan')
            ->call('setModule', 'shipping')
            ->assertSeeText('Pengiriman & Resi Ekspedisi')
            ->call('setModule', 'finance')
            ->assertSeeText('Laporan Keuangan & Mutasi');
    }

    public function test_admin_can_start_design_for_paid_order(): void
    {
        $order = Order::allData()->first();
        $model = Order::find($order['id']);
        $model->data = array_merge($model->data, ['status' => 'Lunas']);
        $model->save();

        Livewire::test(Dashboard::class)
            ->call('startDesign', $order['id'])
            ->assertHasNoErrors();

        $this->assertSame('Desain', Order::find($order['id'])->data['status']);
    }

    public function test_admin_can_save_tracking_number(): void
    {
        $order = Order::allData()->firstWhere('status', 'Produksi');
        $model = Order::find($order['id']);
        $model->data = array_merge($model->data, ['status' => 'Packing']);
        $model->save();

        Livewire::test(Dashboard::class)
            ->call('openDrawer', $order['id'])
            ->set('resiInput', 'JNE88291038')
            ->call('saveResi')
            ->assertHasNoErrors();

        $updated = Order::find($order['id'])->data;

        $this->assertSame('JNE88291038', $updated['resi']);
        $this->assertSame('Dikirim', $updated['status']);
    }
}
