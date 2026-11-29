// app/kontak/page.js

import Link from 'next/link';

export default function KontakPage() {
  return (
    <div className="space-y-6">
      {/* Judul halaman */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Kontak Pustakawan
        </h1>

        <p className="mt-2 text-slate-600">
          Hubungi pustakawan BacaKampus apabila membutuhkan
          informasi mengenai koleksi dan layanan perpustakaan.
        </p>
      </div>

      {/* Informasi jam layanan */}
      <div className="grid gap-4 sm:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">
            Jam Layanan
          </h2>

          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Senin - Jumat: 08.00 - 17.00 WIB</li>
            <li>Sabtu: 09.00 - 14.00 WIB</li>
            <li>Minggu dan Hari Libur: Tutup</li>
          </ul>
        </div>

        {/* Informasi kontak */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">
            Kontak Pustakawan
          </h2>

          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <p>Nama: Admin BacaKampus</p>
            <p>Email: pustakawan@bacakampus.ac.id</p>
            <p>Telepon: (022) 1234567</p>
          </div>
        </div>

      </div>

      {/* Tombol kembali */}
      <Link
        href="/"
        className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}