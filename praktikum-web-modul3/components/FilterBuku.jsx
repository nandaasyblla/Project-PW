// components/FilterBuku.jsx

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { daftarBuku } from '@/data/buku';

export default function FilterBuku() {

  // Menyimpan kategori yang dipilih
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  // Daftar kategori buku
  const daftarKategori = [
    'Semua',
    'Pemrograman',
    'Web',
    'UI/UX',
    'Sistem',
    'Umum',
  ];

  // Memfilter buku berdasarkan kategori
  const bukuTampil =
    kategoriAktif === 'Semua'
      ? daftarBuku
      : daftarBuku.filter(
          (buku) => buku.kategori === kategoriAktif
        );

  return (
    <div>

      {/* Tombol kategori */}
      <div className="mb-6 flex flex-wrap gap-2">
        {daftarKategori.map((kategori) => (
          <button
            key={kategori}
            onClick={() => setKategoriAktif(kategori)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              kategoriAktif === kategori
                ? 'bg-slate-900 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {kategori}
          </button>
        ))}
      </div>

      {/* Informasi kategori */}
      <p className="mb-4 text-sm text-slate-600">
        Menampilkan kategori: <strong>{kategoriAktif}</strong>
        {' '}({bukuTampil.length} buku)
      </p>

      {/* Daftar buku */}
      {bukuTampil.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {bukuTampil.map((buku) => (
            <div
              key={buku.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-400"
            >

              <div>
                <div className="flex items-center justify-between">

                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                    {buku.ikon}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      buku.status === 'Tersedia'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {buku.status}
                  </span>

                </div>

                <h2 className="mt-4 text-lg font-semibold text-slate-900">
                  {buku.judul}
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  {buku.penulis} ({buku.tahun})
                </p>

                <p className="mt-2 text-sm text-slate-600">
                  {buku.ringkasan}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">

                <span className="text-xs text-slate-500">
                  {buku.kategori}
                </span>

                <Link
                  href={`/buku/${buku.id}`}
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Lihat Detail
                </Link>

              </div>

            </div>
          ))}

        </div>
      ) : (
        <p className="rounded-xl bg-white p-6 text-center text-slate-500">
          Tidak ada buku pada kategori ini.
        </p>
      )}

    </div>
  );
}