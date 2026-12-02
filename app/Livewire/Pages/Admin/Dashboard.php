<?php

namespace App\Livewire\Pages\Admin;

use App\Repositories\Contracts\OrderRepositoryInterface;
use App\Services\CatalogService;
use App\Services\DemoAuthService;
use App\Services\OrderWorkflowService;
use Database\Seeders\DemoDataSeeder;
use Illuminate\Support\Collection;
use Livewire\Attributes\Title;
use Livewire\Component;

#[Title('Sistem Manajemen Toko — Kayu Story')]
class Dashboard extends Component
{
    public string $activeModule = 'overview';

    public string $statusFilter = 'Semua';

    public string $searchQuery = '';

    public ?string $selectedOrderId = null;

    public string $resiInput = '';

    public string $toastMsg = '';

    /** @var array<string, mixed> */
    public array $config = [];

    public ?array $currentUser = null;

    public function mount(CatalogService $catalog, DemoAuthService $auth): void
    {
        $this->config = $catalog->storefrontConfig();
        $this->currentUser = $auth->currentUser();
    }

    public function render(OrderRepositoryInterface $orders): mixed
    {
        $orderList = $orders->allData();
        $paidOrders = $orderList->filter(
            fn (array $order): bool => ! in_array($order['status'] ?? '', ['Menunggu Bayar', 'Kedaluwarsa'], true)
        );
        $totalOmset = $paidOrders->sum('total');
        $totalHppKayu = $paidOrders->count() * 55000;
        $totalOngkir = $paidOrders->sum('ongkir');
        $selectedOrder = $this->selectedOrderId ? $orders->findData($this->selectedOrderId) : null;

        return view('livewire.pages.admin.dashboard', [
            'orders' => $orderList,
            'filteredOrders' => $this->filterOrders($orderList),
            'selectedOrder' => $selectedOrder,
            'paidOrders' => $paidOrders,
            'totalOmset' => $totalOmset,
            'totalHppKayu' => $totalHppKayu,
            'totalOngkir' => $totalOngkir,
            'labaBersih' => $totalOmset - $totalHppKayu - $totalOngkir,
        ]);
    }

    public function setModule(string $module): void
    {
        if (! in_array($module, ['overview', 'orders', 'design', 'production', 'shipping', 'finance'], true)) {
            return;
        }

        $this->activeModule = $module;
    }

    public function setStatusFilter(string $status): void
    {
        $this->statusFilter = $status;
        $this->activeModule = 'orders';
    }

    public function openDrawer(OrderRepositoryInterface $orders, string $orderId): void
    {
        $order = $orders->findData($orderId);

        if (! $order) {
            return;
        }

        $this->selectedOrderId = $orderId;
        $this->resiInput = $order['resi'] ?? '';
    }

    public function closeDrawer(): void
    {
        $this->selectedOrderId = null;
        $this->resiInput = '';
    }

    public function saveResi(OrderWorkflowService $workflow, OrderRepositoryInterface $orders): void
    {
        $this->validate([
            'resiInput' => ['required', 'string', 'max:80'],
        ], [
            'resiInput.required' => 'Nomor resi wajib diisi.',
        ]);

        if (! $this->selectedOrderId) {
            return;
        }

        $order = $orders->findData($this->selectedOrderId);
        $resi = strtoupper(trim($this->resiInput));

        $workflow->transition(
            $this->selectedOrderId,
            ['resi' => $resi, 'status' => 'Dikirim'],
            'Admin & Keuangan',
            'Nomor resi '.$resi.' diinput oleh staff. Paket diserahkan ke '.($order['courier'] ?? 'kurir').'.',
        );

        $this->toastMsg = 'Resi '.$resi.' disimpan! Status: Dikirim';
        $this->closeDrawer();
    }

    public function startDesign(OrderWorkflowService $workflow, string $orderId): void
    {
        $workflow->transition(
            $orderId,
            ['status' => 'Desain'],
            'Tim Grafis',
            'Desainer mulai mengerjakan layout mockup ukir kayu.',
        );

        $this->toastMsg = 'Mulai mendesain #'.$orderId;
    }

    public function uploadDraft(
        OrderWorkflowService $workflow,
        OrderRepositoryInterface $orders,
        string $orderId,
    ): void {
        $order = $orders->findData($orderId);
        $draftUrl = $order['photoUrl'] ?? null;

        $workflow->transition(
            $orderId,
            array_filter(['status' => 'Review Draft', 'draft_url' => $draftUrl]),
            'Tim Grafis',
            'Draft desain selesai & diunggah ke halaman pelanggan untuk ditinjau.',
        );

        $this->toastMsg = 'Draft #'.$orderId.' berhasil diunggah ke pelanggan!';
    }

    public function resendRevision(OrderWorkflowService $workflow, string $orderId): void
    {
        $workflow->transition(
            $orderId,
            ['status' => 'Review Draft'],
            'Tim Grafis',
            'Revisi desain selesai diperbaiki & dikirim ulang ke pelanggan.',
        );

        $this->toastMsg = 'Revisi #'.$orderId.' berhasil diunggah ulang!';
    }

    public function startProduction(OrderWorkflowService $workflow, string $orderId): void
    {
        $workflow->transition(
            $orderId,
            ['status' => 'Produksi'],
            'Produksi & Packing',
            'Mulai proses ukir laser kayu pinus di workshop.',
        );

        $this->toastMsg = 'Produksi kayu #'.$orderId.' dimulai';
    }

    public function finishProduction(OrderWorkflowService $workflow, string $orderId): void
    {
        $workflow->transition(
            $orderId,
            ['status' => 'Packing'],
            'Produksi & Packing',
            'Produksi selesai. Paket sedang dibungkus bubble wrap & kartu ucapan.',
        );

        $this->toastMsg = 'Lanjut packing #'.$orderId;
    }

    public function goToShipping(OrderRepositoryInterface $orders, string $orderId): void
    {
        $this->openDrawer($orders, $orderId);
        $this->activeModule = 'shipping';
        $this->toastMsg = 'Paket #'.$orderId.' siap kirim. Silakan masukkan resi kurir.';
    }

    public function reloadData(): void
    {
        app(DemoDataSeeder::class)->run();

        $this->selectedOrderId = null;
        $this->toastMsg = 'Data pesanan berhasil di-refresh!';
    }

    public function logout(DemoAuthService $auth): void
    {
        $auth->logout();
        $this->redirectRoute('login');
    }

    /**
     * @param  Collection<int, array<string, mixed>>  $orders
     * @return Collection<int, array<string, mixed>>
     */
    private function filterOrders(Collection $orders): Collection
    {
        $query = mb_strtolower(trim($this->searchQuery));

        return $orders
            ->filter(fn (array $order): bool => $this->statusFilter === 'Semua' || ($order['status'] ?? '') === $this->statusFilter)
            ->filter(function (array $order) use ($query): bool {
                if ($query === '') {
                    return true;
                }

                return str_contains(mb_strtolower($order['id'] ?? ''), $query)
                    || str_contains(mb_strtolower($order['name'] ?? ''), $query);
            })
            ->values();
    }
}
