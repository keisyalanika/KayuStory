<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\CatalogService;
use Illuminate\Support\Collection;

class ProductController extends Controller
{
    public function __construct(private readonly CatalogService $catalog) {}

    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function index(): Collection
    {
        return $this->catalog->products();
    }
}
