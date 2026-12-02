<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Data demo Kayu Story
    |--------------------------------------------------------------------------
    | Nilai default dipakai oleh seeder, controller, dan komponen Livewire
    | agar bentuk data tetap konsisten di seluruh aplikasi.
    */

    'default_session' => [
        'role' => 'customer',
        'name' => 'Keisya Lanika',
        'email' => 'keisya.lanika@gmail.com',
        'orderId' => 'KSG-0143',
    ],

    'promo_expiry' => '30 November 2026',

    'studio' => [
        'city' => 'Jakarta',
        'workshop' => 'Jakarta, Indonesia',
        'whatsapp' => '08978149658',
        'hours' => '08.00 - 17.00 WIB',
    ],

    'default_order_id' => 'KSG-0143',

    'default_shipping' => [
        'name' => 'Keisya Lanika',
        'phone' => '081234567890',
        'street' => 'Jl. Soekarno Hatta No. 45, RT 03 / RW 07',
        'benchmark' => 'Pagar hitam kayu, seberang Indomaret Lowokwaru, samping gerai fotokopi',
        'province' => 'Jawa Timur',
        'city' => 'Kota Malang',
        'district' => 'Lowokwaru',
        'subdistrict' => 'Jatimulyo',
        'postalCode' => '65141',
        'courierNote' => 'Barang kado kayu pecah belah / fragile. Hubungi via WA bila rumah sedang kosong.',
    ],

    'card_price' => 10000,

    'payment_methods' => [
        'QRIS',
        'Virtual Account BCA',
        'Virtual Account Mandiri',
    ],

    'production_speeds' => [
        ['id' => 'normal', 'label' => 'Normal 5–8 hari', 'cost' => 0],
        ['id' => 'express', 'label' => 'Express 3–4 hari (+Rp100.000)', 'cost' => 100000],
    ],

    'grafir_options' => [
        ['id' => 'tanpa', 'label' => 'Tanpa Grafir / Polos', 'cost' => 0],
        ['id' => 'grafir', 'label' => 'Tambah Grafir (+Rp50.000)', 'cost' => 50000],
    ],

    'moments' => [
        'Anniversary',
        'Ulang Tahun',
        'Wisuda',
        'Valentine',
        'Pernikahan',
        'Hari Ibu / Ayah',
        'Kenang-kenangan Sahabat',
    ],

    'couriers' => [
        ['id' => 'jne', 'name' => 'JNE REG', 'est' => '2–3 hari', 'price' => 18000],
        ['id' => 'jnt', 'name' => 'J&T Express', 'est' => '1–2 hari', 'price' => 21000],
        ['id' => 'sicepat', 'name' => 'SiCepat REG', 'est' => '2–3 hari', 'price' => 19000],
    ],

    'statuses' => [
        'Menunggu Bayar',
        'Kedaluwarsa',
        'Lunas',
        'Desain',
        'Review Draft',
        'Revisi Diminta',
        'Desain Disetujui',
        'Produksi',
        'Packing',
        'Dikirim',
        'Diterima',
    ],

    'instagram' => [
        'handle' => 'kayu_story.gift',
        'profile_url' => 'https://www.instagram.com/kayu_story.gift/',
        'reel_url' => 'https://www.instagram.com/reel/DXesKOaE-Gl/',
        'video' => '/videos/reel.mp4',
        'image' => '/videos/reel-poster.png',
        'caption' => 'setiap putaran punya kenangan ✨👐',
        'liked_by' => 'nadia.permata',
        'likes' => 69100,
        'comments' => 196,
        'shares' => 137,
        'saves' => 5600,
    ],

    'default_photos' => [
        '/spinning-box-pine-premium.jpg',
        '/spinning-box-dark-walnut.jpg',
        '/variant-frosty-white.jpg',
        '/variant-brown-oak.jpg',
        '/spinning-box-lineup.jpg',
        '/variant-walnut-supreme.jpg',
        '/variant-pine-wood.jpg',
        '/catalog-kayu-story.jpg',
        '/spinning-box-pine-premium.jpg',
        '/spinning-box-dark-walnut.jpg',
        '/variant-frosty-white.jpg',
        '/variant-brown-oak.jpg',
        '/spinning-box-lineup.jpg',
        '/variant-walnut-supreme.jpg',
        '/spinning-box-pine-premium.jpg',
        '/catalog-kayu-story.jpg',
    ],
];
