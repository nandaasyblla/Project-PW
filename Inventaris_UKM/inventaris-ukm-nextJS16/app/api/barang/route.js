import { NextResponse } from "next/server";
import { getSemuaBarang } from "@/lib/barangStore";

export async function GET() {
  return NextResponse.json({ total: getSemuaBarang().length, data: getSemuaBarang() }, { status: 200 });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const nama = typeof body.nama === "string" ? body.nama.trim() : "";
    const kategori = typeof body.kategori === "string" ? body.kategori.trim() : "";
    const jumlah = Number(body.jumlah);
    const kondisi = typeof body.kondisi === "string" ? body.kondisi.trim() : "";

    if (!nama || !kategori || !Number.isInteger(jumlah) || jumlah < 0 ||
        !["Baik", "Perlu Perbaikan", "Rusak"].includes(kondisi)) {
      return NextResponse.json(
        { pesan: "Input tidak valid. Nama, kategori, jumlah bilangan bulat minimal 0, dan kondisi wajib diisi." },
        { status: 400 }
      );
    }

    const daftar = getSemuaBarang();
    const idBaru = daftar.length ? Math.max(...daftar.map((item) => item.id)) + 1 : 1;
    const barangBaru = { id: idBaru, nama, kategori, jumlah, kondisi };
    daftar.push(barangBaru);
    return NextResponse.json({ pesan: "Barang berhasil ditambahkan.", data: barangBaru }, { status: 201 });
  } catch {
    return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
  }
}