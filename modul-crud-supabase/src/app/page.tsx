import { createNote, deleteNote, getNotes, updateNote } from "./actions";

export default async function HomePage() {
  const notes = await getNotes();

  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">
        Catatan Praktikum (Next.js + Prisma + Supabase)
      </h1>

      {/* FORMULIR CREATE */}
      <form action={createNote} className="space-y-3 border p-4 rounded">
        <h2 className="font-semibold text-sm">Tambah Catatan Baru</h2>

        <input
          name="title"
          placeholder="Judul catatan..."
          required
          className="w-full border p-2 rounded text-sm"
        />

        <textarea
          name="content"
          placeholder="Tulis isi catatan di sini..."
          required
          className="w-full border p-2 rounded text-sm"
        />

        {/* PILIH KATEGORI */}
        <select
          name="category"
          defaultValue="Umum"
          className="w-full border p-2 rounded text-sm"
        >
          <option value="Kuliah">Kuliah</option>
          <option value="Pribadi">Pribadi</option>
          <option value="Umum">Umum</option>
        </select>

        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm"
        >
          Simpan Catatan
        </button>
      </form>

      {/* DAFTAR CATATAN */}
      <section className="space-y-3">
        <h2 className="font-semibold text-sm">
          Daftar Catatan Tersimpan ({notes.length})
        </h2>

        {notes.length === 0 ? (
          <p className="text-sm text-gray-500">
            Belum ada catatan di database.
          </p>
        ) : (
          notes.map(
            (note: {
              id: number;
              title: string;
              content: string;
              category: string;
            }) => (
              <div key={note.id} className="border p-4 rounded space-y-3">
                {/* LABEL KATEGORI */}
                <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                  {note.category}
                </span>

                {/* FORMULIR UPDATE */}
                <form action={updateNote} className="space-y-2">
                  <input type="hidden" name="id" value={note.id} />

                  <input
                    name="title"
                    defaultValue={note.title}
                    className="w-full font-semibold border-b pb-1 text-sm"
                  />

                  <textarea
                    name="content"
                    defaultValue={note.content}
                    className="w-full text-sm border p-2 rounded"
                  />

                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                  >
                    Simpan Perubahan
                  </button>
                </form>

                {/* FORMULIR DELETE */}
                <form action={deleteNote}>
                  <input type="hidden" name="id" value={note.id} />

                  <button
                    type="submit"
                    className="text-red-600 text-xs underline"
                  >
                    Hapus Catatan
                  </button>
                </form>
              </div>
            ),
          )
        )}
      </section>
    </main>
  );
}
