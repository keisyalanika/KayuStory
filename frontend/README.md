# Kayu Story — Frontend

Website Kayu Story (TanStack Start + React). Seluruh data katalog, pesanan,
ulasan, dan sesi login diambil dari REST API Laravel di folder `../backend`.
Tidak ada data domain yang di-hardcode di frontend.

## Menjalankan

```sh
npm install
cp .env.example .env
npm run dev
```

Website aktif di `http://localhost:8080` dan memanggil API sesuai
`VITE_API_BASE_URL` (default `http://localhost:8000/api`).

Pastikan backend sudah berjalan lebih dulu. Lihat `../README.md` untuk alur
lengkap menjalankan frontend dan backend.

## Perintah

| Perintah        | Fungsi                       |
| --------------- | ---------------------------- |
| `npm run dev`   | Jalankan server development  |
| `npm run build` | Build produksi               |
| `npm run lint`  | Cek ESLint + Prettier        |
| `npm test`      | Jalankan unit test (Vitest)  |

## Struktur

- `src/routes/` — hanya definisi route TanStack; isi halaman diimpor dari folder fitur.
- `src/features/toko/` — state hook, header/footer, wizard, ulasan, pesanan, modal toko.
- `src/features/toko/steps/` — komponen per langkah wizard pemesanan.
- `src/features/admin/` — state hook, sidebar/topbar, dan modul dashboard admin.
- `src/features/admin/modules/` — komponen per modul admin + detail pesanan.
- `src/components/landing/` — section landing page (hero, katalog, ulasan, footer, dll).
- `src/components/auth/` — header, panel login, dan footer halaman masuk.
- `src/api/ksg-client.ts` — satu-satunya klien HTTP ke REST API backend.
- `src/shared/ksg.ts` — tipe data dan konstanta yang dipakai lintas halaman.
