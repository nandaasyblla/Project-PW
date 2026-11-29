import Link from 'next/link';

export default function KontakPage() {
  const kontak = [
    {
      ikon: '📸',
      judul: 'Instagram',
      isi: '@muastudio',
      link: 'https://instagram.com/',
      tombol: 'Kunjungi Instagram',
    },
    {
      ikon: '🎵',
      judul: 'TikTok',
      isi: '@muastudio',
      link: 'https://tiktok.com/',
      tombol: 'Kunjungi TikTok',
    },
    {
      ikon: '✉️',
      judul: 'Email',
      isi: 'muastudio@email.com',
      link: 'mailto:muastudio@email.com',
      tombol: 'Kirim Email',
    },
    {
      ikon: '📱',
      judul: 'WhatsApp',
      isi: '+62 812-2343-3796',
      link: 'https://wa.me/6281223433796',
      tombol: 'Hubungi WhatsApp',
    },
  ];

  return (
    <div className="space-y-10">

      {/* Header */}
      <section className="rounded-3xl bg-[#f8dfe2] px-6 py-12 text-center">

        <p className="text-sm font-semibold tracking-widest text-pink-700">
          GET IN TOUCH
        </p>

        <h1 className="mt-3 text-3xl font-bold text-[#743d4b]">
          Contact Us
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#875d67]">
          Punya pertanyaan atau ingin melakukan booking makeup?
          Jangan ragu untuk menghubungi MUA Studio.
          Kami siap membantu kebutuhan makeup-mu!
        </p>

      </section>

      {/* Informasi MUA */}
      <section className="rounded-2xl border border-pink-100 bg-white p-6 sm:p-8">

        <div className="text-center">

          <div className="text-4xl">💄</div>

          <h2 className="mt-3 text-2xl font-bold text-[#743d4b]">
            MUA Studio
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Professional Makeup Artist
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Menyediakan layanan makeup untuk berbagai
            kebutuhan, mulai dari daily makeup, party,
            wisuda, lamaran, hingga wedding.
          </p>

        </div>

      </section>

      {/* Contact Information */}
      <section>

        <h2 className="text-center text-2xl font-bold text-[#743d4b]">
          Get In Touch With Us
        </h2>

        <p className="mt-2 text-center text-sm text-slate-500">
          Hubungi kami melalui kontak berikut.
        </p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">

          {kontak.map((item) => (

            <div
              key={item.judul}
              className="rounded-2xl border border-pink-100 bg-white p-6 text-center transition hover:shadow-md"
            >

              <div className="text-4xl">
                {item.ikon}
              </div>

              <h3 className="mt-3 font-bold text-[#743d4b]">
                {item.judul}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {item.isi}
              </p>

              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block rounded-lg bg-pink-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-pink-800"
              >
                {item.tombol}
              </a>

            </div>

          ))}

        </div>

      </section>

      {/* Operational Information */}
      <section className="rounded-2xl bg-[#fff0f1] p-7">

        <h2 className="text-center text-xl font-bold text-[#743d4b]">
          Business Information
        </h2>

        <div className="mx-auto mt-5 max-w-lg space-y-4 text-sm text-slate-600">

          <div className="flex justify-between gap-4">
            <span>Nama MUA</span>
            <strong className="text-right">Nanda Syabilla</strong>
          </div>

          <div className="flex justify-between gap-4">
            <span>Jam Operasional</span>
            <strong className="text-right">08.00 – 20.00 WIB</strong>
          </div>

          <div className="flex justify-between gap-4">
            <span>Hari Operasional</span>
            <strong className="text-right">Senin – Minggu</strong>
          </div>

          <div className="flex justify-between gap-4">
            <span>Sistem Booking</span>
            <strong className="text-right">By Appointment</strong>
          </div>

        </div>

      </section>

      {/* Booking CTA */}
      <section className="rounded-2xl bg-[#f8dfe2] p-8 text-center">

        <h2 className="text-2xl font-bold text-[#743d4b]">
          Let's Make You Beautiful!
        </h2>

        <p className="mt-3 text-sm text-[#875d67]">
          Jadwalkan makeup-mu sekarang dan tampil percaya diri
          di setiap momen spesial.
        </p>

        <a
          href="https://wa.me/6281223433796"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block rounded-lg bg-pink-700 px-6 py-3 text-sm font-semibold text-white hover:bg-pink-800"
        >
          Booking Now
        </a>

      </section>

    </div>
  );
}