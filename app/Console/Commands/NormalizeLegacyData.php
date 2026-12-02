<?php

namespace App\Console\Commands;

use App\Services\LegacyDataImporter;
use Illuminate\Console\Command;

class NormalizeLegacyData extends Command
{
    protected $signature = 'kayustory:normalize-data';

    protected $description = 'Backfill normalized tables from legacy JSON data columns.';

    public function handle(LegacyDataImporter $importer): int
    {
        $products = $importer->importProducts();
        $orders = $importer->importOrders();
        $reviews = $importer->importReviews();
        $session = $importer->importCurrentSession();

        $this->info("Products: {$products}");
        $this->info("Orders: {$orders}");
        $this->info("Reviews: {$reviews}");
        $this->info('Session: '.($session ? 'imported' : 'skipped'));

        return self::SUCCESS;
    }
}
