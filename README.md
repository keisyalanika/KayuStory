# Kayu Story

Aplikasi web Kayu Story: landing page, pemesanan kado kayu kustom, ulasan pelanggan, dan dashboard operasional admin. Dibangun sebagai satu aplikasi **Laravel 13 + Livewire 4 + Tailwind CSS 4**.

## Prasyarat

- PHP 8.3+
- Composer
- Node.js 18+ dan npm (untuk build aset)
- MySQL 8+

Cek versi:

```sh
php -v
composer -V
node -v
npm -v
```

## Setup

```sh
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
npm run build
```

Sesuaikan koneksi database di `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=kayustory_db
DB_USERNAME=root
DB_PASSWORD=
```

Buat database `kayustory_db` terlebih dahulu, lalu jalankan migrasi dan seeder:

```sh
php artisan migrate --seed
```

## Menjalankan

Untuk development dengan hot reload:

```sh
composer run dev
```

Perintah ini menjalankan Laravel HTTP server, Vite, dan queue listener sekaligus. Buka:

```text
http://127.0.0.1:8000
```

Untuk mode production-like:

```sh
npm run build
php artisan serve
```

## Halaman

| URL | Fungsi |
| --- | --- |
| `/` | Landing page produk |
| `/login` | Login pelanggan / admin (demo) |
| `/toko` | Wizard pesanan, ulasan, dan pesanan saya |
| `/admin` | Dashboard operasional admin |

## Fitur

- Landing page server-rendered dengan katalog produk dan ulasan.
- Wizard pemesanan 4 langkah: produk, kustomisasi + upload foto, pengiriman, pembayaran.
- Upload hingga 16 foto kenangan ke `storage/app/public/orders`.
- Status pesanan, log alur, review draft desain, revisi, resi, dan konfirmasi diterima.
- Ulasan pembeli dengan rating dan foto.
- Dashboard admin: overview, pesanan, studio desain, produksi, pengiriman, dan keuangan.
- REST API lama tetap tersedia di `/api` untuk kompatibilitas.

## Testing

```sh
php artisan test
```

Test menggunakan SQLite in-memory, jadi tidak mengganggu database MySQL development.

## Struktur Singkat

```text
app/
├─ Http/Controllers/Api/     # REST API lama
├─ Livewire/Pages/           # Halaman Livewire
├─ Models/                   # Order, Product, Review, AppSession
├─ Services/                 # Checkout, workflow, katalog, auth, review
└─ Support/                  # Money, StatusTone

resources/
├─ css/app.css               # Tailwind + design system
├─ js/app.js
└─ views/
   ├─ layouts/app.blade.php
   ├─ components/            # Komponen Blade landing & UI
   └─ livewire/pages/        # View halaman Livewire

database/
├─ data/                     # Data demo produk, order, review
├─ migrations/
└─ seeders/
```

## Catatan Development

- `storage:link` wajib dijalankan sekali agar foto pesanan dapat diakses publik.
- Data demo dapat dikembalikan lewat tombol **Muat Ulang Data** di dashboard admin atau `php artisan db:seed --class=DemoDataSeeder`.
- Login masih berupa demo session tanpa validasi password. Untuk produksi, ganti dengan autentikasi Laravel yang sesungguhnya.
