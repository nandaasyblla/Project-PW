// app/portfolio/page.js

const portfolio = [
  {
    nama: 'Natural Makeup',
    kategori: 'Daily Look',
    ikon: '🌸',
  },
  {
    nama: 'Soft Glam Makeup',
    kategori: 'Party Look',
    ikon: '✨',
  },
  {
    nama: 'Graduation Makeup',
    kategori: 'Special Look',
    ikon: '🎓',
  },
  {
    nama: 'Bridal Makeup',
    kategori: 'Wedding Look',
    ikon: '👰',
  },
  {
    nama: 'Elegant Makeup',
    kategori: 'Party Look',
    ikon: '💄',
  },
  {
    nama: 'Engagement Makeup',
    kategori: 'Special Look',
    ikon: '💐',
  },
];

export default function PortfolioPage() {
  return (
    <div>

      <div className="text-center">
        <h1 className="text-3xl font-bold text-[#743d4b]">
          Our Portfolio
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          Beberapa hasil makeup dari MUA Studio.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {portfolio.map((item, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-pink-100 bg-white"
          >

            <div className="flex h-48 items-center justify-center bg-[#f8dfe2] text-6xl">
              {item.ikon}
            </div>

            <div className="p-5">
              <p className="text-xs font-medium text-pink-600">
                {item.kategori}
              </p>

              <h2 className="mt-2 font-bold text-[#743d4b]">
                {item.nama}
              </h2>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}