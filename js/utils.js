// js/utils.js — utilitas lintas modul (named export)

export function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

export function formatPesan({ nama, kategori, pesan }) {
  return `Halo, saya ${nama} ingin menyampaikan pesan mengenai ${kategori}: ${pesan}`;
}

// Parameter rest (...anak) menampung semua elemen anak yang ingin ditempelkan.
export function el(tag, className, teks = "", ...anak) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (teks) node.textContent = teks;
  node.append(...anak);
  return node;
}

// Class: data alat + perilakunya (label harga) menjadi satu kesatuan.
export class Alat {
  constructor({ id, nama, kategori, harga, gambar }) {
    this.id = id;
    this.nama = nama;
    this.kategori = kategori;
    this.harga = harga;
    this.gambar = gambar;
  }

  get hargaLabel() {
    return `${formatRupiah(this.harga)} / hari`;
  }
}
