const dataAwal = [
  { id: 1, nama: "Kamera DSLR", kategori: "Elektronik", jumlah: 3, kondisi: "Baik" },
  { id: 2, nama: "Tripod Kamera", kategori: "Perlengkapan", jumlah: 5, kondisi: "Baik" },
  { id: 3, nama: "Proyektor", kategori: "Elektronik", jumlah: 1, kondisi: "Perlu Perbaikan" },
  { id: 4, nama: "Speaker Portable", kategori: "Elektronik", jumlah: 2, kondisi: "Baik" }
];

if (!globalThis.inventarisUKM) {
  globalThis.inventarisUKM = [...dataAwal];
}

export function getSemuaBarang() {
  return globalThis.inventarisUKM;
}

export function setSemuaBarang(dataBaru) {
  globalThis.inventarisUKM = dataBaru;
}