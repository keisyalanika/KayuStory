<?php

namespace Database\Seeders;

use App\Services\LegacyDataImporter;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        app(LegacyDataImporter::class)->importProducts();
    }
}
