// app/layanan/layout.js

export default function LayananLayout({ children }) {
  return (
    <section className="space-y-6">

      <div className="rounded-2xl bg-[#f8dfe2] px-6 py-5">

        <p className="text-xs font-semibold tracking-widest text-pink-700">
          MUA STUDIO SERVICES
        </p>

        <h2 className="mt-2 text-xl font-bold text-[#743d4b]">
          Find Your Perfect Makeup Look
        </h2>

        <p className="mt-2 text-sm text-[#875d67]">
          Pilih layanan makeup yang sesuai dengan kebutuhanmu.
        </p>

      </div>

      {children}

    </section>
  );
}