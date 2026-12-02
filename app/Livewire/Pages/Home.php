<?php

namespace App\Livewire\Pages;

use App\Services\CatalogService;
use Livewire\Attributes\Title;
use Livewire\Component;

#[Title('Kayu Story — Every Wood Tells a Story · Studio Kado Kayu Personal')]
class Home extends Component
{
    public string $trackCode = '';

    public function track(): void
    {
        if (trim($this->trackCode) === '') {
            return;
        }

        $this->redirectRoute('store');
    }

    public function render(CatalogService $catalog): mixed
    {
        $products = $catalog->products();
        $reviews = $catalog->reviews();
        $config = $catalog->storefrontConfig();

        return view('livewire.pages.home', [
            'products' => $products,
            'reviews' => $reviews,
            'config' => $config,
            'reviewCount' => $reviews->count(),
            'instagram' => config('kayustory.instagram', []),
        ]);
    }
}
