<?php

namespace Database\Seeders;

use App\Models\AppSession;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin Kayu Story',
            'email' => 'admin@kayustorygift.com',
        ]);

        $this->call([
            ProductSeeder::class,
            DemoDataSeeder::class,
        ]);

        AppSession::updateOrCreate(
            ['id' => 'current'],
            ['user' => config('kayustory.default_session')],
        );
    }
}
