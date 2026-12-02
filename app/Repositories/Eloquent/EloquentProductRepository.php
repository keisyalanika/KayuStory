<?php

namespace App\Repositories\Eloquent;

use App\Models\Product;
use App\Repositories\Contracts\ProductRepositoryInterface;
use Illuminate\Support\Collection;

class EloquentProductRepository implements ProductRepositoryInterface
{
    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function allData(): Collection
    {
        return Product::query()
            ->with(['features', 'colors'])
            ->orderBy('id')
            ->get()
            ->map(fn (Product $product): array => $product->toLegacyArray())
            ->values();
    }

    /**
     * @return array<string, mixed>|null
     */
    public function findData(int $id): ?array
    {
        $product = Product::query()
            ->with(['features', 'colors'])
            ->find($id);

        return $product?->toLegacyArray();
    }

    public function findModel(int $id): ?Product
    {
        return Product::query()->with(['features', 'colors'])->find($id);
    }

    public function findByName(string $name): ?Product
    {
        return Product::query()->where('name', $name)->first();
    }
}
