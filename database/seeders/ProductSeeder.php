<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $path = database_path('data/products.json');

        if (! is_file($path)) {
            return;
        }

        $products = json_decode((string) file_get_contents($path), true) ?: [];

        foreach ($products as $product) {
            if (! isset($product['id'])) {
                continue;
            }

            Product::updateOrCreate(
                ['id' => $product['id']],
                ['data' => $product],
            );
        }
    }
}
