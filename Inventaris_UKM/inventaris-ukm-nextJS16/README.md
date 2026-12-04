# Inventaris UKM — Next.js 16


## Teknologi
- Next.js 16 
- JavaScript
- React 19
- Tailwind CSS 4
- DummyJSON Products API (API publik gratis)
- Postman untuk pengujian REST API

## Instalasi
1. Pastikan Node.js minimal 20.9 sudah terpasang.
2. Buka folder project di VS Code.
3. Buka terminal pada folder project.
4. Jalankan:
   ```bash
   npm install
   npm run dev
   ```
5. Buka http://localhost:3002

## Halaman
- `/` — Dashboard inventaris (Client Component), terhubung ke API internal.
- `/referensi` — Data produk dari DummyJSON menggunakan Server Component, `loading.js`, dan `error.js`.

## Endpoint API
- `GET /api/barang` — membaca seluruh barang.
- `POST /api/barang` — menambahkan barang.
- `GET /api/barang/[id]` — membaca detail barang.
- `PATCH /api/barang/[id]` — memperbarui sebagian data barang.
- `DELETE /api/barang/[id]` — menghapus barang.

## Contoh body POST
```json
{
  "nama": "Laptop",
  "kategori": "Elektronik",
  "jumlah": 2,
  "kondisi": "Baik"
}
```

## Contoh body PATCH
```json
{
  "jumlah": 4,
  "kondisi": "Perlu Perbaikan"
}
```

## Validasi
- `400 Bad Request`: nama/kategori kosong, jumlah bukan bilangan bulat atau kurang dari 0, kondisi tidak sesuai, JSON salah, atau body PATCH kosong/tidak valid.
- `404 Not Found`: ID barang tidak tersedia.
- `201 Created`: barang berhasil ditambahkan.
- `200 OK`: pembacaan, perubahan, atau penghapusan berhasil.

## Catatan penyimpanan
Data CRUD disimpan sementara pada memori server menggunakan `globalThis`, bukan database permanen. Data dapat kembali ke data awal ketika server development dimulai ulang.
