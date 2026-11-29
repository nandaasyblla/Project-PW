// components/FilterLayanan.jsx

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { daftarLayanan, daftarKategori } from '@/data/layanan';

export default function FilterLayanan() {

  // Menyimpan kategori yang dipilih
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  // Filter layanan
  const layananTampil =
    kategoriAktif === 'Semua'
      ? daftarLayanan
      : daftarLayanan.filter(
          (item) => item.kategori === kategoriAktif
        );

  return (
    <div>

      {/* Tombol kategori */}
      <div className="mb-6 flex flex-wrap gap-2">

        {daftarKategori.map((kategori) => (
          <button
            key={kategori}
            onClick={() => setKategoriAktif(kategori)}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              kategoriAktif === kategori
                ? 'bg-pink-700 text-white'
                : 'border border-pink-200 bg-white text-slate-600 hover:bg-pink-50'
            }`}
          >
            {kategori}
          </button>
        ))}

      </div>

      <p className="mb-5 text-sm text-slate-500">
        Kategori: <strong>{kategoriAktif}</strong>
        {' '}({layananTampil.length} layanan)
      </p>

      {/* Daftar layanan */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {layananTampil.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-pink-100 bg-white p-6 transition hover:border-pink-300 hover:shadow-md"
          >

            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#f8dfe2] text-3xl">
              {item.ikon}
            </div>

            <h3 className="mt-4 font-bold text-[#743d4b]">
              {item.nama}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {item.deskripsi}
            </p>

            <div className="mt-4 flex justify-between text-sm">
              <span className="text-slate-500">
                {item.durasi}
              </span>

              <span className="font-bold text-pink-700">
                {item.harga}
              </span>
            </div>

            <Link
              href={`/layanan/${item.id}`}
              className="mt-5 block rounded-lg bg-pink-700 py-2.5 text-center text-sm font-semibold text-white hover:bg-pink-800"
            >
              Lihat Detail
            </Link>

          </div>
        ))}

      </div>

      {layananTampil.length === 0 && (
        <p className="text-center text-slate-500">
          Layanan tidak ditemukan.
        </p>
      )}

    </div>
  );
}