# Kayu Story — Monorepo Frontend & Backend

Satu folder utama `KayuStory/` berisi dua proyek yang berjalan terpisah:

```
KayuStory/
├── backend/     # Laravel 13 — REST API (PHP)
└── frontend/    # TanStack Start + React — website (Node/npm)
```

- `backend/` melayani data (produk, pesanan, ulasan, sesi login) lewat REST API
  di `http://localhost:8000/api`.
- `frontend/` adalah website yang memanggil REST API tersebut, diatur lewat
  variabel `VITE_API_BASE_URL`.

Keduanya **tidak** saling menyalin kode: frontend hanya berkomunikasi lewat HTTP
ke backend.

---

## Prasyarat

- PHP 8.3+ dan Composer
- Node.js 18+ dan npm

Cek dengan:

```sh
php -v
composer -V
node -v
npm -v
```

---

## 1. Menjalankan Backend (Laravel REST API)

Buka terminal pertama:

```sh
cd KayuStory/backend
composer install
cp .env.example .env          # Windows PowerShell: Copy-Item .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve --host=127.0.0.1 --port=8000
```

API aktif di `http://localhost:8000/api`.

Database yang dipakai adalah **SQLite** (`database/database.sqlite`) sehingga
tidak perlu memasang MySQL. Jika file database belum ada, buat dulu:

```sh
# Windows (cmd/PowerShell)
type nul > database\database.sqlite

# macOS / Linux
touch database/database.sqlite
```

Endpoint utama:

| Method | Endpoint             | Fungsi                          |
| ------ | -------------------- | ------------------------------- |
| GET    | `/api/health`        | Cek status API                  |
| GET    | `/api/config`        | Konfigurasi momen, kurir, status, foto |
| GET    | `/api/products`      | Daftar produk                   |
| GET    | `/api/orders`        | Daftar pesanan                  |
| POST   | `/api/orders`        | Buat pesanan baru               |
| PUT    | `/api/orders`        | Simpan ulang seluruh pesanan    |
| POST   | `/api/orders/reset`  | Reset data demo pesanan/ulasan  |
| GET    | `/api/reviews`       | Daftar ulasan                   |
| POST   | `/api/reviews`       | Tambah ulasan                   |
| GET    | `/api/auth/session`  | Sesi pengguna aktif             |
| POST   | `/api/auth/login`    | Simpan sesi login               |
| POST   | `/api/auth/logout`   | Hapus sesi login                |

---

## 2. Menjalankan Frontend (Website)

Buka terminal kedua (biarkan backend tetap berjalan):

```sh
cd KayuStory/frontend
npm install
cp .env.example .env          # Windows PowerShell: Copy-Item .env.example .env
npm run dev
```

Website aktif di `http://localhost:8080`.

`.env` frontend:

```
VITE_API_BASE_URL=http://localhost:8000/api
```

Jika `VITE_API_BASE_URL` tidak diisi, frontend tetap memakai default
`http://localhost:8000/api`.

---

## Ringkasan alur menjalankan

| Terminal   | Perintah                                              | URL                    |
| ---------- | ----------------------------------------------------- | ---------------------- |
| Terminal 1 | `cd KayuStory/backend && php artisan serve`           | http://localhost:8000  |
| Terminal 2 | `cd KayuStory/frontend && npm run dev`                | http://localhost:8080  |

Backend dan frontend memang dijalankan **terpisah**. Frontend akan menampilkan
error koneksi bila backend belum menyala, dan sebaliknya data tidak akan muncul
tanpa REST API.
