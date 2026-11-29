// app/not-found.js

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-2xl border border-pink-100 bg-white p-10 text-center">

      <p className="text-5xl font-bold text-pink-700">
        404
      </p>

      <h1 className="mt-4 text-xl font-bold text-[#743d4b]">
        Page Not Found
      </h1>

      <p className="mt-3 text-sm text-slate-500">
        Maaf, halaman atau layanan makeup yang kamu
        cari tidak tersedia di MUA Studio.
      </p>

      <Link
        href="/layanan"
        className="mt-6 inline-block rounded-lg bg-pink-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-pink-800"
      >
        Kembali ke Layanan
      </Link>

    </div>
  );
}