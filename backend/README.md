# Kayu Story — Backend (REST API)

Laravel 13 API untuk website Kayu Story. Database memakai SQLite
(`database/database.sqlite`) dan data demo dimuat dari `database/data/*.json`.

## Menjalankan

```sh
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve --host=127.0.0.1 --port=8000
```

API aktif di `http://localhost:8000/api`. Frontend dijalankan terpisah; lihat
`../README.md` untuk alur lengkap.

## Endpoint

| Method | Endpoint            | Fungsi                          |
| ------ | ------------------- | ------------------------------- |
| GET    | `/api/health`       | Cek status API                  |
| GET    | `/api/config`       | Konfigurasi momen, kurir, status, foto |
| GET    | `/api/products`     | Daftar produk                   |
| GET    | `/api/orders`       | Daftar pesanan                  |
| POST   | `/api/orders`       | Buat pesanan baru               |
| PUT    | `/api/orders`       | Simpan ulang seluruh pesanan    |
| POST   | `/api/orders/reset` | Reset data demo pesanan/ulasan  |
| GET    | `/api/reviews`      | Daftar ulasan                   |
| POST   | `/api/reviews`      | Tambah ulasan                   |
| GET    | `/api/auth/session` | Sesi pengguna aktif             |
| POST   | `/api/auth/login`   | Simpan sesi login               |
| POST   | `/api/auth/logout`  | Hapus sesi login                |

## Struktur

- `routes/api.php` — definisi seluruh endpoint API.
- `app/Http/Controllers/Api/` — controller per domain.
- `app/Models/` — model Eloquent (data disimpan sebagai kolom JSON).
- `database/seeders/` — seeder produk, sesi default, dan data demo.
- `tests/Feature/ApiTest.php` — kontrak endpoint yang dipakai frontend.

## Perintah

| Perintah                       | Fungsi                     |
| ------------------------------ | -------------------------- |
| `php artisan serve`            | Jalankan API               |
| `php artisan migrate:fresh --seed` | Reset database + demo  |
| `php artisan test`             | Jalankan test (PHPUnit)    |
| `./vendor/bin/pint`            | Rapikan format PHP         |
