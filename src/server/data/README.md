# Data wilayah

- `wilayah-kodepos.json` — mapping kode kelurahan/desa ke kode pos.
  Sumber: https://github.com/cahyadsn/wilayah_kodepos (MIT),
  berdasarkan Kepmendagri No 300.2.2-2138 Tahun 2025.
- `../lib/data/regency-coordinates.json` — koordinat pusat kabupaten/kota
  untuk Sulawesi dan Kalimantan, diekstrak dari
  https://github.com/cahyadsn/wilayah (`db/wilayah_level_1_2.sql`).

Data wilayah provinsi/kabupaten/kecamatan/kelurahan diambil saat runtime dari
https://wilayah.id/api.
