// app/layanan/[id]/page.js

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarLayanan } from '@/data/layanan';

// Menghasilkan parameter ID layanan
export function generateStaticParams() {
  return daftarLayanan.map((item) => ({
    id: item.id,
  }));
}

// Halaman detail layanan
export default async function DetailLayananPage({ params }) {

  // Mengambil ID dari URL
  const { id } = await params;

  // Mencari layanan berdasarkan ID
  const layanan = daftarLayanan.find(
    (item) => item.id === id
  );

  // Jika layanan tidak ditemukan
  if (!layanan) {
    notFound();
  }

  return (
    <div className="space-y-6">

      <Link
        href="/layanan"
        className="text-sm font-medium text-pink-700 hover:underline"
      >
        ← Kembali ke Layanan
      </Link>

      <article className="rounded-2xl border border-pink-100 bg-white p-7 sm:p-10">

        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#f8dfe2] text-5xl">
          {layanan.ikon}
        </div>

        <span className="mt-6 inline-block rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
          {layanan.kategori}
        </span>

        <h1 className="mt-3 text-3xl font-bold text-[#743d4b]">
          {layanan.nama}
        </h1>

        <p className="mt-4 leading-relaxed text-slate-600">
          {layanan.deskripsi}
        </p>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">

          <div className="rounded-xl bg-[#fff4f3] p-5">
            <p className="text-sm text-slate-500">
              Harga Layanan
            </p>

            <p className="mt-2 text-xl font-bold text-pink-700">
              {layanan.harga}
            </p>
          </div>

          <div className="rounded-xl bg-[#fff4f3] p-5">
            <p className="text-sm text-slate-500">
              Durasi Makeup
            </p>

            <p className="mt-2 text-xl font-bold text-[#743d4b]">
              {layanan.durasi}
            </p>
          </div>

        </div>

        <Link
          href="/tentang"
          className="mt-7 inline-block rounded-lg bg-pink-700 px-6 py-3 text-sm font-semibold text-white hover:bg-pink-800"
        >
          Hubungi MUA Studio
        </Link>

      </article>

    </div>
  );
}