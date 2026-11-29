import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  const keunggulan = [
    {
      gambar: '/images/professional-makeup.jpeg',
      judul: 'Professional Makeup',
      deskripsi:
        'Hasil makeup rapi dan profesional yang disesuaikan dengan kebutuhan setiap pelanggan.',
    },
    {
      gambar: '/images/personalized-look.jpeg',
      judul: 'Personalized Look',
      deskripsi:
        'Tampilan makeup yang disesuaikan dengan karakter wajah, kepribadian, dan keinginan pelanggan.',
    },
    {
      gambar: '/images/quality-product.jpg',
      judul: 'Quality Products',
      deskripsi:
        'Menggunakan produk makeup berkualitas untuk menghasilkan riasan yang cantik dan tahan lama.',
    },
  ];

  return (
    <div className="space-y-12">

      {/* Hero Section */}
      <section className="overflow-hidden rounded-3xl bg-[#f8dfe2] p-8 sm:p-14">

        <div className="max-w-2xl">

          <p className="text-sm font-semibold tracking-widest text-pink-700">
            PROFESSIONAL MAKEUP ARTIST
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-[#743d4b] sm:text-5xl">
            Enhance Your Natural Beauty
          </h1>

          <p className="mt-5 leading-relaxed text-[#875d67]">
            Tampil lebih percaya diri dengan layanan makeup
            profesional yang disesuaikan dengan kebutuhan
            dan karakter wajahmu.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">

            <Link
              href="/layanan"
              className="rounded-lg bg-pink-700 px-6 py-3 text-sm font-semibold text-white hover:bg-pink-800"
            >
              Lihat Layanan
            </Link>

            <Link
              href="/portfolio"
              className="rounded-lg border border-pink-700 px-6 py-3 text-sm font-semibold text-pink-800 hover:bg-white/50"
            >
              Lihat Portfolio
            </Link>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section>

        <div className="text-center">
          <p className="text-sm font-semibold tracking-widest text-pink-600">
            OUR ADVANTAGES
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#743d4b]">
            Why Choose Us?
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Alasan mengapa MUA Studio menjadi pilihan
            untuk mempercantik penampilanmu.
          </p>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {keunggulan.map((item) => (

            <div
              key={item.judul}
              className="overflow-hidden rounded-2xl border border-pink-100 bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="relative h-56 w-full">
                <Image
                  src={item.gambar}
                  alt={item.judul}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6 text-center">

                <h3 className="font-bold text-[#743d4b]">
                  {item.judul}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {item.deskripsi}
                </p>

              </div>

            </div>

          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl bg-[#f8dfe2] p-8 text-center">

        <h2 className="text-2xl font-bold text-[#743d4b]">
          Ready for Your Special Look?
        </h2>

        <p className="mt-2 text-sm text-[#875d67]">
          Temukan layanan makeup yang sesuai dengan kebutuhanmu.
        </p>

        <Link
          href="/layanan"
          className="mt-5 inline-block rounded-lg bg-pink-700 px-6 py-3 text-sm font-semibold text-white hover:bg-pink-800"
        >
          Explore Our Services
        </Link>

      </section>

    </div>
  );
}