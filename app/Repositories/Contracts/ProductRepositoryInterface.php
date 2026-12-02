<?php

namespace App\Repositories\Contracts;

use App\Models\Product;
use Illuminate\Support\Collection;

interface ProductRepositoryInterface
{
    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function allData(): Collection;

    /**
     * @return array<string, mixed>|null
     */
    public function findData(int $id): ?array;

    public function findModel(int $id): ?Product;

    public function findByName(string $name): ?Product;
}
