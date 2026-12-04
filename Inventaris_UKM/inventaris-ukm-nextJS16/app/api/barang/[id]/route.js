import { NextResponse } from "next/server";
import { getSemuaBarang, setSemuaBarang } from "@/lib/barangStore";

export async function GET(_request, { params }) {
  const { id } = await params;
  const barang = getSemuaBarang().find((item) => item.id === Number(id));
  if (!barang) return NextResponse.json({ pesan: `Barang dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  return NextResponse.json({ data: barang }, { status: 200 });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const barang = getSemuaBarang().find((item) => item.id === Number(id));
  if (!barang) return NextResponse.json({ pesan: `Barang dengan ID ${id} tidak ditemukan.` }, { status: 404 });

  try {
    const body = await request.json();
    const allowed = ["nama", "kategori", "jumlah", "kondisi"];
    const keys = Object.keys(body);
    if (!keys.length || keys.some((key) => !allowed.includes(key))) {
      return NextResponse.json({ pesan: "Data perubahan kosong atau memiliki field yang tidak diizinkan." }, { status: 400 });
    }
    if ("nama" in body && (typeof body.nama !== "string" || !body.nama.trim())) {
      return NextResponse.json({ pesan: "Nama barang tidak boleh kosong." }, { status: 400 });
    }
    if ("kategori" in body && (typeof body.kategori !== "string" || !body.kategori.trim())) {
      return NextResponse.json({ pesan: "Kategori tidak boleh kosong." }, { status: 400 });
    }
    if ("jumlah" in body && (!Number.isInteger(body.jumlah) || body.jumlah < 0)) {
      return NextResponse.json({ pesan: "Jumlah harus berupa bilangan bulat minimal 0." }, { status: 400 });
    }
    if ("kondisi" in body && !["Baik", "Perlu Perbaikan", "Rusak"].includes(body.kondisi)) {
      return NextResponse.json({ pesan: "Kondisi barang tidak valid." }, { status: 400 });
    }

    if ("nama" in body) barang.nama = body.nama.trim();
    if ("kategori" in body) barang.kategori = body.kategori.trim();
    if ("jumlah" in body) barang.jumlah = body.jumlah;
    if ("kondisi" in body) barang.kondisi = body.kondisi;
    return NextResponse.json({ pesan: "Data barang berhasil diperbarui.", data: barang }, { status: 200 });
  } catch {
    return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
  }
}

export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftar = getSemuaBarang();
  const ada = daftar.some((item) => item.id === Number(id));
  if (!ada) return NextResponse.json({ pesan: `Barang dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  setSemuaBarang(daftar.filter((item) => item.id !== Number(id)));
  return NextResponse.json({ pesan: `Barang dengan ID ${id} berhasil dihapus.` }, { status: 200 });
}