import Link from "next/link";
import { notFound } from "next/navigation";

export default async function DetailResep({ params }) {

  // Mengambil ID dari dynamic route
  const { id } = await params;

  // Mengambil detail resep dari API publik
  const res = await fetch(
    `https://dummyjson.com/recipes/${id}`,
    {
      cache: "no-store",
    }
  );

  // Jika resep tidak ditemukan
  if (!res.ok) {
    notFound();
  }

  // Mengubah respons menjadi JSON
  const resep = await res.json();

  return (
    <section className="space-y-6">

      {/* Tombol kembali */}
      <Link
        href="/inspirasi"
        className="text-sm font-semibold text-stone-700 underline"
      >
        ← Kembali ke daftar resep
      </Link>

      {/* Informasi resep */}
      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">

        <p className="text-sm font-semibold text-stone-500">
          {resep.cuisine}
        </p>

        <h1 className="mt-2 text-2xl font-bold text-stone-900">
          {resep.name}
        </h1>

        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">

          <div className="rounded-lg bg-stone-100 p-3">
            <p className="text-xs text-stone-500">Rating</p>
            <p className="font-bold">{resep.rating} / 5</p>
          </div>

          <div className="rounded-lg bg-stone-100 p-3">
            <p className="text-xs text-stone-500">Kesulitan</p>
            <p className="font-bold">{resep.difficulty}</p>
          </div>

          <div className="rounded-lg bg-stone-100 p-3">
            <p className="text-xs text-stone-500">Persiapan</p>
            <p className="font-bold">
              {resep.prepTimeMinutes} menit
            </p>
          </div>

          <div className="rounded-lg bg-stone-100 p-3">
            <p className="text-xs text-stone-500">Porsi</p>
            <p className="font-bold">{resep.servings}</p>
          </div>

        </div>
      </div>

      {/* Daftar bahan */}
      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">

        <h2 className="text-lg font-bold text-stone-900">
          Bahan-bahan (Ingredients)
        </h2>

        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-stone-700">
          {resep.ingredients.map((bahan, index) => (
            <li key={index}>{bahan}</li>
          ))}
        </ul>

      </div>

      {/* Petunjuk memasak */}
      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">

        <h2 className="text-lg font-bold text-stone-900">
          Langkah Memasak
        </h2>

        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-stone-700">
          {resep.instructions.map((langkah, index) => (
            <li key={index}>{langkah}</li>
          ))}
        </ol>

      </div>

    </section>
  );
}