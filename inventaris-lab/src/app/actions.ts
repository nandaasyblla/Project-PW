"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// READ dan SEARCH: Mengambil data barang
export async function getBarangs(keyword: string = "") {
  return await prisma.barang.findMany({
    where: keyword
      ? {
          nama: {
            contains: keyword,
            mode: "insensitive",
          },
        }
      : {},
    orderBy: {
      id: "desc",
    },
  });
}

// CREATE: Menambahkan barang
export async function createBarang(formData: FormData) {
  const nama = String(formData.get("nama") || "").trim();
  const jumlah = Number(formData.get("jumlah"));
  const kondisi = String(formData.get("kondisi") || "");
  const tersedia = String(formData.get("tersedia")) === "true";

  if (!nama || !kondisi || !Number.isInteger(jumlah) || jumlah < 0) {
    return;
  }

  await prisma.barang.create({
    data: {
      nama,
      jumlah,
      kondisi,
      tersedia,
    },
  });

  revalidatePath("/");
}

// UPDATE: Mengubah data barang
export async function updateBarang(formData: FormData) {
  const id = Number(formData.get("id"));
  const nama = String(formData.get("nama") || "").trim();
  const jumlah = Number(formData.get("jumlah"));
  const kondisi = String(formData.get("kondisi") || "");
  const tersedia = String(formData.get("tersedia")) === "true";

  if (
    !Number.isInteger(id) ||
    id <= 0 ||
    !nama ||
    !kondisi ||
    !Number.isInteger(jumlah) ||
    jumlah < 0
  ) {
    return;
  }

  await prisma.barang.update({
    where: { id },
    data: {
      nama,
      jumlah,
      kondisi,
      tersedia,
    },
  });

  revalidatePath("/");
}

// DELETE: Menghapus barang
export async function deleteBarang(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    return;
  }

  await prisma.barang.delete({
    where: { id },
  });

  revalidatePath("/");
}