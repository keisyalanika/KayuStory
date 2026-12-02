<?php

namespace App\Livewire\Pages;

use App\Repositories\Contracts\OrderRepositoryInterface;
use App\Services\CatalogService;
use App\Services\CheckoutService;
use App\Services\DemoAuthService;
use App\Services\OrderWorkflowService;
use App\Services\ReviewService;
use Illuminate\Support\Collection;
use Illuminate\Validation\Rule;
use Livewire\Attributes\Title;
use Livewire\Component;
use Livewire\Features\SupportFileUploads\TemporaryUploadedFile;
use Livewire\WithFileUploads;

#[Title('Pesan Kado Kayu Kustom — Kayu Story Gift')]
class Store extends Component
{
    use WithFileUploads;

    public string $activeTab = 'pesan';

    public int $wizardStep = 0;

    /** @var Collection<int, array<string, mixed>> */
    public Collection $products;

    /** @var array<string, mixed> */
    public array $config = [];

    public int $selectedProductId = 0;

    public string $selectedColor = 'Brown Oak';

    public string $selectedMoment = '';

    public string $customText = 'us ♡ thank you, 2025';

    public string $productionSpeed = 'normal';

    public string $grafirOption = 'tanpa';

    /** @var array<int, TemporaryUploadedFile> */
    public array $photoUploads = [];

    /** @var array<int, string> */
    public array $uploadedPhotos = [];

    public int $activePreviewIndex = 0;

    public bool $includeCard = true;

    public string $cardMsg = 'Selamat hari jadi kita yang ke-3 tahun sayang ❤️';

    /** @var array<string, string> */
    public array $shippingDetails = [];

    public string $selectedCourierId = '';

    public string $paymentMethod = '';

    public string $orderSortBy = 'terbaru';

    public string $orderFilterStatus = 'Semua';

    public string $orderSearch = '';

    /** @var array<string, bool> */
    public array $expandedLogs = [];

    public ?string $proofOrderId = null;

    public ?string $payOrderId = null;

    public ?string $zoomPhotoUrl = null;

    public bool $showRevisionModal = false;

    public string $revisionNote = '';

    public bool $showLineupModal = false;

    public bool $showReviewModal = false;

    public string $reviewOrderId = '';

    public int $reviewRating = 5;

    public string $reviewComment = '';

    public string $reviewProduct = '';

    public string $reviewFilter = 'Semua';

    public ?string $pendingOrderId = null;

    public string $toastMsg = '';

    public ?array $currentUser = null;

    public function mount(CatalogService $catalog, DemoAuthService $auth): void
    {
        $this->products = $catalog->products();
        $this->config = $catalog->storefrontConfig();
        $this->currentUser = $auth->currentUser();

        $firstProduct = $this->products->first();
        $this->selectedProductId = (int) ($firstProduct['id'] ?? 0);

        $requestedProductId = (int) request('product');

        if ($requestedProductId > 0 && $this->products->contains('id', $requestedProductId)) {
            $this->selectedProductId = $requestedProductId;
        }

        $this->selectedMoment = $this->config['moments'][0] ?? '';
        $this->selectedCourierId = $this->config['couriers'][0]['id'] ?? '';
        $this->uploadedPhotos = $this->config['defaultPhotos'];
        $this->shippingDetails = $this->config['defaultShipping'];
        $this->paymentMethod = $this->config['paymentMethods'][0] ?? '';
        $this->reviewProduct = $firstProduct['name'] ?? '';
    }

    public function render(CatalogService $catalog, OrderRepositoryInterface $orders): mixed
    {
        $orderList = $orders->allData();

        return view('livewire.pages.store', [
            'orders' => $orderList,
            'reviews' => $catalog->reviews(),
            'filteredOrders' => $this->filterOrders($orderList),
            'selectedProduct' => $this->selectedProduct(),
            'totals' => $this->totals(),
            'previewPhotos' => $this->previewPhotos(),
            'proofOrder' => $this->proofOrderId ? $orders->findData($this->proofOrderId) : null,
            'payOrder' => $this->payOrderId ? $orders->findData($this->payOrderId) : null,
        ]);
    }

    public function setTab(string $tab): void
    {
        if (! in_array($tab, ['pesan', 'ulasan', 'pesanan-saya'], true)) {
            return;
        }

        $this->activeTab = $tab;
        $this->toastMsg = '';
    }

    public function startNewOrder(): void
    {
        $this->activeTab = 'pesan';
        $this->wizardStep = 0;
    }

    public function selectProduct(int $productId): void
    {
        $this->selectedProductId = $productId;
    }

    public function selectProductColor(int $productId, string $color): void
    {
        $this->selectedProductId = $productId;
        $this->selectedColor = $color;
    }

    public function selectColor(string $color): void
    {
        $this->selectedColor = $color;
    }

    public function setProductionSpeed(string $speed): void
    {
        $this->productionSpeed = $speed;
    }

    public function setGrafirOption(string $option): void
    {
        $this->grafirOption = $option;
    }

    public function setPaymentMethod(string $method): void
    {
        $this->paymentMethod = $method;
    }

    public function selectMoment(string $moment): void
    {
        $this->selectedMoment = $moment;
    }

    public function selectCourier(string $courierId): void
    {
        $this->selectedCourierId = $courierId;
    }

    public function goToStep(int $step): void
    {
        $this->wizardStep = max(0, min(3, $step));
    }

    public function nextStep(): void
    {
        $this->wizardStep = min(3, $this->wizardStep + 1);
    }

    public function previousStep(): void
    {
        $this->wizardStep = max(0, $this->wizardStep - 1);
    }

    public function updatedPhotoUploads(): void
    {
        $this->validate([
            'photoUploads.*' => ['image', 'max:5120'],
        ]);

        if (count($this->photoUploads) > 16) {
            $this->photoUploads = array_slice($this->photoUploads, 0, 16);
        }

        $this->activePreviewIndex = 0;
        $this->toastMsg = '✓ Berhasil memuat '.count($this->photoUploads).' foto kenangan!';
    }

    public function removePhoto(int $index): void
    {
        unset($this->photoUploads[$index]);
        $this->photoUploads = array_values($this->photoUploads);
        $this->activePreviewIndex = 0;
    }

    public function setPreviewIndex(int $index): void
    {
        $this->activePreviewIndex = max(0, min(15, $index));
    }

    public function submitOrder(CheckoutService $checkout): void
    {
        $this->validate([
            'shippingDetails.name' => ['required', 'string', 'max:120'],
            'shippingDetails.phone' => ['required', 'string', 'max:30'],
            'shippingDetails.street' => ['required', 'string', 'max:255'],
            'shippingDetails.benchmark' => ['required', 'string', 'max:255'],
            'shippingDetails.province' => ['required', 'string', 'max:120'],
            'shippingDetails.city' => ['required', 'string', 'max:120'],
            'shippingDetails.district' => ['required', 'string', 'max:120'],
            'shippingDetails.subdistrict' => ['required', 'string', 'max:120'],
            'shippingDetails.postalCode' => ['required', 'string', 'max:20'],
            'selectedMoment' => ['required', 'string', 'max:120'],
            'paymentMethod' => ['required', Rule::in(config('kayustory.payment_methods', []))],
            'photoUploads.*' => ['image', 'max:5120'],
        ], [
            'shippingDetails.name.required' => 'Nama penerima wajib diisi.',
            'shippingDetails.phone.required' => 'Nomor WhatsApp wajib diisi.',
            'shippingDetails.street.required' => 'Alamat jalan wajib diisi.',
            'shippingDetails.benchmark.required' => 'Patokan lokasi wajib diisi.',
            'shippingDetails.province.required' => 'Provinsi wajib diisi.',
            'shippingDetails.city.required' => 'Kota/kabupaten wajib diisi.',
            'shippingDetails.district.required' => 'Kecamatan wajib diisi.',
            'shippingDetails.subdistrict.required' => 'Kelurahan wajib diisi.',
            'shippingDetails.postalCode.required' => 'Kode pos wajib diisi.',
        ]);

        $order = $checkout->create([
            'productId' => $this->selectedProductId,
            'variantColor' => $this->selectedColor,
            'moment' => $this->selectedMoment,
            'customText' => $this->customText,
            'productionSpeed' => $this->productionSpeed,
            'grafirOption' => $this->grafirOption,
            'card' => $this->includeCard,
            'cardMsg' => $this->cardMsg,
            'shippingDetails' => $this->shippingDetails,
            'courierId' => $this->selectedCourierId,
            'paymentMethod' => $this->paymentMethod,
        ], $this->photoUploads);

        $this->pendingOrderId = $order['id'];
        $this->wizardStep = 3;
        $this->toastMsg = 'Pesanan #'.$order['id'].' berhasil dibuat!';
    }

    public function confirmPayment(
        OrderWorkflowService $workflow,
        OrderRepositoryInterface $orders,
        ?string $orderId = null,
    ): void {
        $id = $orderId ?: $this->pendingOrderId ?: $orders->latestId();

        if (! $id) {
            return;
        }

        $order = $orders->findData($id);
        $method = $order['paymentMethod'] ?? null;

        $workflow->confirmPayment($id, $method);

        $this->payOrderId = null;
        $this->pendingOrderId = $id;
        $this->toastMsg = '✓ Pembayaran #'.$id.' berhasil diverifikasi!';
    }

    public function approveDraft(OrderWorkflowService $workflow, ?string $orderId = null): void
    {
        $id = $orderId ?: $this->proofOrderId;

        if (! $id) {
            return;
        }

        $workflow->approveDraft($id);

        $this->proofOrderId = null;
        $this->toastMsg = '🎉 Desain #'.$id.' disetujui! Kado mulai dikerjakan di workshop.';
    }

    public function submitRevision(OrderWorkflowService $workflow): void
    {
        $this->validate([
            'revisionNote' => ['required', 'string', 'max:1000'],
        ]);

        if (! $this->proofOrderId) {
            return;
        }

        $workflow->requestRevision($this->proofOrderId, trim($this->revisionNote));

        $this->revisionNote = '';
        $this->showRevisionModal = false;
        $this->proofOrderId = null;
        $this->toastMsg = 'Catatan revisi berhasil dikirim ke tim desainer.';
    }

    public function markReceived(OrderWorkflowService $workflow, string $orderId): void
    {
        $workflow->markReceived($orderId);
        $this->toastMsg = '✓ Pesanan #'.$orderId.' telah selesai diterima. Terima kasih!';
    }

    public function setOrderFilterStatus(string $status): void
    {
        $this->orderFilterStatus = $status;
    }

    public function setOrderSortBy(string $sort): void
    {
        $this->orderSortBy = $sort;
    }

    public function resetOrderFilters(): void
    {
        $this->orderFilterStatus = 'Semua';
        $this->orderSearch = '';
        $this->orderSortBy = 'terbaru';
    }

    public function toggleOrderLog(string $orderId): void
    {
        $this->expandedLogs[$orderId] = ! ($this->expandedLogs[$orderId] ?? false);
    }

    public function openProof(string $orderId): void
    {
        $this->proofOrderId = $orderId;
        $this->showRevisionModal = false;
    }

    public function closeProof(): void
    {
        $this->proofOrderId = null;
        $this->showRevisionModal = false;
    }

    public function openPayment(string $orderId): void
    {
        $this->payOrderId = $orderId;
    }

    public function closePayment(): void
    {
        $this->payOrderId = null;
    }

    public function closeReview(): void
    {
        $this->showReviewModal = false;
    }

    public function openZoom(string $url): void
    {
        $this->zoomPhotoUrl = $url;
    }

    public function closeZoom(): void
    {
        $this->zoomPhotoUrl = null;
    }

    public function openReview(string $orderId, string $productName): void
    {
        $this->reviewOrderId = $orderId;
        $this->reviewProduct = $productName;
        $this->reviewRating = 5;
        $this->reviewComment = '';
        $this->showReviewModal = true;
    }

    public function openNewReview(): void
    {
        $this->openReview('', $this->products->first()['name'] ?? '');
    }

    public function setReviewFilter(string $filter): void
    {
        $this->reviewFilter = $filter;
    }

    public function openLineup(): void
    {
        $this->showLineupModal = true;
    }

    public function closeLineup(): void
    {
        $this->showLineupModal = false;
    }

    public function createReview(ReviewService $reviews): void
    {
        $this->validate([
            'reviewProduct' => ['required', 'string', 'max:120'],
            'reviewRating' => ['required', 'integer', 'between:1,5'],
            'reviewComment' => ['required', 'string', 'max:2000'],
        ], [
            'reviewComment.required' => 'Ceritakan pengalamanmu terlebih dahulu.',
        ]);

        $reviews->create([
            'orderId' => $this->reviewOrderId ?: null,
            'userName' => $this->currentUser['name'] ?? 'Keisya Lanika',
            'productName' => $this->reviewProduct,
            'rating' => $this->reviewRating,
            'comment' => trim($this->reviewComment),
            'photoUrl' => str_contains($this->reviewProduct, 'Lite')
                ? '/spinning-box-dark-walnut.jpg'
                : '/spinning-box-pine-premium.jpg',
        ]);

        $this->reviewComment = '';
        $this->showReviewModal = false;
        $this->toastMsg = 'Terima kasih! Ulasan Anda berhasil diterbitkan.';
    }

    public function logout(DemoAuthService $auth): void
    {
        $auth->logout();
        $this->redirectRoute('login');
    }

    /**
     * @return array<string, mixed>
     */
    private function selectedProduct(): array
    {
        return $this->products->firstWhere('id', $this->selectedProductId) ?? $this->products->first() ?? [];
    }

    /**
     * @return array<string, int|float|string|bool>
     */
    private function totals(): array
    {
        $product = $this->selectedProduct();
        $isPremium = (int) ($product['id'] ?? 0) === 1;
        $speed = $this->findOption($this->config['productionSpeeds'] ?? [], $this->productionSpeed);
        $grafir = $this->findOption($this->config['grafirOptions'] ?? [], $this->grafirOption);
        $courier = $this->findOption($this->config['couriers'] ?? [], $this->selectedCourierId);

        $subtotal = (int) ($product['price'] ?? 0);
        $speedCost = (int) ($speed['cost'] ?? 0);
        $grafirCost = $isPremium ? (int) ($grafir['cost'] ?? 0) : 0;
        $cardPrice = $this->includeCard ? (int) ($this->config['cardPrice'] ?? 0) : 0;
        $ongkir = (int) ($courier['price'] ?? 0);

        return [
            'isPremium' => $isPremium,
            'speed' => $speed,
            'grafir' => $grafir,
            'courier' => $courier,
            'subtotal' => $subtotal,
            'speedCost' => $speedCost,
            'grafirCost' => $grafirCost,
            'cardPrice' => $cardPrice,
            'ongkir' => $ongkir,
            'grandTotal' => $subtotal + $speedCost + $grafirCost + $cardPrice + $ongkir,
        ];
    }

    /**
     * @return array<int, string>
     */
    private function previewPhotos(): array
    {
        $photos = [];

        foreach ($this->photoUploads as $upload) {
            try {
                $photos[] = $upload->temporaryUrl();
            } catch (\Throwable) {
                // Temporary URL is unavailable outside a file upload request.
            }
        }

        $remaining = 16 - count($photos);

        if ($remaining > 0) {
            $photos = array_merge($photos, array_slice($this->uploadedPhotos, count($photos), $remaining));
        }

        return array_slice($photos, 0, 16);
    }

    /**
     * @param  Collection<int, array<string, mixed>>  $orders
     * @return Collection<int, array<string, mixed>>
     */
    private function filterOrders(Collection $orders): Collection
    {
        $rank = [
            'Menunggu Bayar' => 1,
            'Lunas' => 2,
            'Desain' => 3,
            'Review Draft' => 4,
            'Revisi Diminta' => 4.5,
            'Desain Disetujui' => 5,
            'Produksi' => 6,
            'Packing' => 7,
            'Dikirim' => 8,
            'Diterima' => 9,
        ];

        $filtered = $orders
            ->filter(function (array $order): bool {
                $status = $order['status'] ?? '';

                return match ($this->orderFilterStatus) {
                    'Semua' => true,
                    'Menunggu Bayar' => $status === 'Menunggu Bayar',
                    'Review & Desain' => in_array($status, ['Desain', 'Review Draft', 'Revisi Diminta'], true),
                    'Produksi & Packing' => in_array($status, ['Desain Disetujui', 'Produksi', 'Packing'], true),
                    'Sedang Dikirim' => $status === 'Dikirim',
                    'Selesai' => $status === 'Diterima',
                    default => true,
                };
            })
            ->filter(function (array $order): bool {
                $query = mb_strtolower(trim($this->orderSearch));

                if ($query === '') {
                    return true;
                }

                return str_contains(mb_strtolower($order['id'] ?? ''), $query)
                    || str_contains(mb_strtolower($order['product'] ?? ''), $query)
                    || str_contains(mb_strtolower($order['name'] ?? ''), $query)
                    || str_contains(mb_strtolower($order['resi'] ?? ''), $query);
            });

        return match ($this->orderSortBy) {
            'terlama' => $filtered->sortBy('id')->values(),
            'harga-tinggi' => $filtered->sortByDesc('total')->values(),
            'harga-rendah' => $filtered->sortBy('total')->values(),
            'progress' => $filtered->sortByDesc(fn (array $order): float => $rank[$order['status'] ?? ''] ?? 0)->values(),
            default => $filtered->sortByDesc('id')->values(),
        };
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
