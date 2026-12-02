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

        $session = config('kayustory.default_session');

        AppSession::updateOrCreate(
            ['id' => 'current'],
            [
                'role' => $session['role'] ?? null,
                'name' => $session['name'] ?? null,
                'email' => $session['email'] ?? null,
                'order_id' => $session['orderId'] ?? null,
                'user' => $session,
            ],
        );
    }
}
