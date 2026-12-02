<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\Review;
use App\Services\LegacyDataImporter;
use Illuminate\Database\Seeder;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        Order::query()->delete();
        Review::query()->delete();

        $importer = app(LegacyDataImporter::class);
        $importer->importOrders();
        $importer->importReviews();
    }
}
