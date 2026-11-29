// app/layanan/page.js

import FilterLayanan from '@/components/FilterLayanan';

export default function LayananPage() {
  return (
    <div>

      <h1 className="text-2xl font-bold text-[#743d4b]">
        Our Makeup Services
      </h1>

      <p className="mt-2 text-sm text-slate-500">
        Temukan berbagai pilihan layanan makeup
        sesuai kebutuhan dan acara spesialmu.
      </p>

      <div className="mt-7">
        <FilterLayanan />
      </div>

    </div>
  );
}