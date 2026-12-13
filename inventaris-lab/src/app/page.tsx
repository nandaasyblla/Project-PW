import { Suspense } from "react";
import { connection } from "next/server";
import {
  createBarang,
  deleteBarang,
  getBarangs,
  updateBarang,
} from "./actions";

type HomePageProps = {
  searchParams: Promise<{
    q?: string;
  }>;
};

// HALAMAN UTAMA
export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <Suspense fallback={<div className="p-6">Loading...</div>}>
      <HomePageContent searchParams={searchParams} />
    </Suspense>
  );
}

// KONTEN HALAMAN
async function HomePageContent({ searchParams }: HomePageProps) {
  await connection();

  const params = await searchParams;
  const keyword = params.q || "";
  const barangs = await getBarangs(keyword);

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* HEADER */}
        <header className="bg-white p-6 rounded-xl shadow-sm">
          <h1 className="text-2xl font-bold text-gray-800">
            Inventaris Laboratorium
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Aplikasi Pengelolaan Data Barang Laboratorium
          </p>
        </header>

        {/* FORM TAMBAH BARANG */}
        <section className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-lg mb-4">Tambah Barang</h2>

          <form action={createBarang} className="grid gap-3 md:grid-cols-2">
            <input
              name="nama"
              placeholder="Nama barang"
              required
              className="border rounded-lg p-2"
            />

            <input
              name="jumlah"
              type="number"
              min="0"
              placeholder="Jumlah barang"
              required
              className="border rounded-lg p-2"
            />

            <select
              name="kondisi"
              required
              className="border rounded-lg p-2"
              defaultValue="Baik"
            >
              <option value="Baik">Baik</option>
              <option value="Rusak Ringan">Rusak Ringan</option>
              <option value="Rusak Berat">Rusak Berat</option>
            </select>

            <select
              name="tersedia"
              className="border rounded-lg p-2"
              defaultValue="true"
            >
              <option value="true">Tersedia</option>
              <option value="false">Tidak Tersedia</option>
            </select>

            <button
              type="submit"
              className="md:col-span-2 bg-blue-600 text-white rounded-lg p-2 hover:bg-blue-700"
            >
              Simpan Barang
            </button>
          </form>
        </section>

        {/* FORM PENCARIAN */}
        <section className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-lg mb-3">Cari Barang</h2>

          <form method="GET" className="flex gap-2">
            <input
              name="q"
              defaultValue={keyword}
              placeholder="Masukkan nama barang..."
              className="border rounded-lg p-2 flex-1"
            />

            <button
              type="submit"
              className="bg-gray-800 text-white px-4 rounded-lg"
            >
              Cari
            </button>
          </form>
        </section>

        {/* DAFTAR BARANG */}
        <section className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-lg mb-4">
            Daftar Barang ({barangs.length})
          </h2>

          {barangs.length === 0 ? (
            <p className="text-gray-500 text-sm">
              Data barang tidak ditemukan.
            </p>
          ) : (
            <div className="space-y-4">
              {barangs.map(
                (barang: Awaited<ReturnType<typeof getBarangs>>[number]) => (
                  <div
                    key={barang.id}
                    className="border rounded-lg p-4 space-y-3"
                  >
                    <div className="flex flex-wrap justify-between gap-2">
                      <h3 className="font-bold text-gray-800">{barang.nama}</h3>

                      <span
                        className={`text-xs px-3 py-1 rounded-full ${
                          barang.tersedia
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {barang.tersedia ? "Tersedia" : "Tidak Tersedia"}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600">
                      Jumlah: {barang.jumlah}
                    </p>

                    <p className="text-sm text-gray-600">
                      Kondisi: {barang.kondisi}
                    </p>

                    <p className="text-xs text-gray-400">
                      Tanggal masuk:{" "}
                      {barang.tanggalMasuk.toLocaleDateString("id-ID")}
                    </p>

                    {/* FORM UPDATE */}
                    <form
                      action={updateBarang}
                      className="grid gap-2 md:grid-cols-2"
                    >
                      <input type="hidden" name="id" value={barang.id} />

                      <input
                        name="nama"
                        defaultValue={barang.nama}
                        required
                        className="border rounded p-2 text-sm"
                      />

                      <input
                        name="jumlah"
                        type="number"
                        min="0"
                        defaultValue={barang.jumlah}
                        required
                        className="border rounded p-2 text-sm"
                      />

                      <select
                        name="kondisi"
                        defaultValue={barang.kondisi}
                        className="border rounded p-2 text-sm"
                      >
                        <option value="Baik">Baik</option>
                        <option value="Rusak Ringan">Rusak Ringan</option>
                        <option value="Rusak Berat">Rusak Berat</option>
                      </select>

                      <select
                        name="tersedia"
                        defaultValue={String(barang.tersedia)}
                        className="border rounded p-2 text-sm"
                      >
                        <option value="true">Tersedia</option>
                        <option value="false">Tidak Tersedia</option>
                      </select>

                      <button
                        type="submit"
                        className="bg-blue-600 text-white rounded p-2 text-sm"
                      >
                        Simpan Perubahan
                      </button>
                    </form>

                    {/* FORM DELETE */}
                    <form action={deleteBarang}>
                      <input type="hidden" name="id" value={barang.id} />

                      <button
                        type="submit"
                        className="text-red-600 text-sm underline"
                      >
                        Hapus Barang
                      </button>
                    </form>
                  </div>
                ),
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
