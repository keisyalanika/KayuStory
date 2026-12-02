<?php

namespace App\Repositories\Contracts;

use App\Models\Review;
use Illuminate\Support\Collection;

interface ReviewRepositoryInterface
{
    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function allData(): Collection;

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function create(array $attributes): Review;

    public function deleteAll(): void;
}
