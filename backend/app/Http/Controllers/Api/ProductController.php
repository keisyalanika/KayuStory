<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Support\Collection;

class ProductController extends Controller
{
    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function index(): Collection
    {
        return Product::orderBy('id')
            ->get()
            ->map(fn (Product $product) => $product->data)
            ->values();
    }
}
