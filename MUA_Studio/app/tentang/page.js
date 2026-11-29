// app/tentang/page.js

import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-8">

      <section className="rounded-3xl bg-[#f8dfe2] p-8 sm:p-12">

        <p className="text-sm font-semibold tracking-widest text-pink-700">
          ABOUT US
        </p>

        <h1 className="mt-4 text-3xl font-bold text-[#743d4b]">
          About MUA Studio
        </h1>

        <p className="mt-5 max-w-2xl leading-relaxed text-[#875d67]">
          MUA Studio merupakan layanan Makeup Artist yang
          berfokus pada kecantikan dan kepercayaan diri
          pelanggan melalui hasil riasan yang profesional.
          Kami menyediakan berbagai layanan makeup untuk
          kebutuhan sehari-hari hingga acara spesial.
        </p>

      </section>

      <section className="grid gap-5 sm:grid-cols-2">

        <div className="rounded-2xl border border-pink-100 bg-white p-6">

          <h2 className="font-bold text-[#743d4b]">
            Our Vision
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Menjadi layanan makeup artist yang mampu
            memberikan hasil riasan berkualitas dan
            meningkatkan kepercayaan diri pelanggan.
          </p>

        </div>

        <div className="rounded-2xl border border-pink-100 bg-white p-6">

          <h2 className="font-bold text-[#743d4b]">
            Our Mission
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Memberikan pelayanan makeup yang profesional,
            menyediakan pilihan layanan yang beragam,
            dan mengutamakan kepuasan pelanggan.
          </p>

        </div>

      </section>

      <div className="text-center">
        <Link
          href="/layanan"
          className="inline-block rounded-lg bg-pink-700 px-6 py-3 text-sm font-semibold text-white hover:bg-pink-800"
        >
          Lihat Layanan Kami
        </Link>
      </div>

    </div>
  );
}