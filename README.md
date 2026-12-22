# Rental Kamera Kampus — Praktikum Pemrograman Web I, Minggu 13

ES6, Modular JavaScript & Konsumsi Data Eksternal (Sub-CPMK 06.1.2).

**Nama:** Sausan Aliyah Syarifah · **NIM:** 60225061 · **Kelas:** INF-D

## Cara menjalankan
Modul ES6 tidak berjalan lewat `file://`. Jalankan server lokal dari folder proyek:

```
python3 -m http.server 8013
```
Lalu buka http://localhost:8013

## Struktur folder
```
rental-kamera/
├── index.html
├── css/style.css
├── js/
│   ├── utils.js       formatRupiah(), formatPesan(), el(), class Alat
│   ├── api.js         ambilJSON(): fetch + cek respons.ok + cek content-type
│   ├── galeri.js      render kartu + interaksi klik/hover + empat state
│   ├── form.js        validasi & kirim form kontak
│   ├── newsletter.js  checkbox info promo
│   └── app.js         titik masuk: pasang tombol, muat data awal
├── data/produk.json, produk-kosong.json
└── img/               6 gambar SVG alat
```
Urutan dependensi: `index.html → app.js → galeri.js → api.js & utils.js` (tidak ada impor melingkar).

## Fitur ES6 yang diterapkan
| Fitur | Lokasi |
|---|---|
| let / const | `js/galeri.js` baris 17 |
| Arrow function | `js/galeri.js` baris 31 |
| Template literal | `js/galeri.js` baris 33 |
| Destructuring | `js/galeri.js` baris 37 |
| Spread | `js/galeri.js` baris 85 |
| Rest parameter | `js/utils.js` baris 12 |
| Class | `js/utils.js` baris 21 |
| Default parameter | `js/galeri.js` baris 70 |
| Nullish coalescing (??) | `js/galeri.js` baris 21 |

## Empat state galeri
| State | Pemicu | Tampilan | Aksesibilitas |
|---|---|---|---|
| loading | permintaan berjalan | "Memuat data alat…" | `aria-busy="true"` |
| empty | `data/produk-kosong.json` (`[]`) | "Belum ada alat…" | `role="status"` |
| success | `data/produk.json` | 6 kartu + jumlah alat | `role="status"` |
| error | `data/tidak-ada.json` (HTTP 404) | pesan galat + tombol **Coba lagi** | `role="alert"` |

Interaksi: klik foto (atau Enter/Spasi saat difokus) menampilkan nama alat di bawah galeri tanpa `alert()`; hover kartu memakai `classList` (`mouseenter`/`mouseleave`).

## Lembar observasi (isi apa adanya setelah menguji)
| No | Langkah / state | Input atau aksi | Output aktual | Sesuai? | Catatan |
|---|---|---|---|---|---|
| 1 | 1.6 Refaktor | Kirim form kosong | | | |
| 2 | 1.6 Refaktor | Kirim form valid | | | |
| 3 | 1.6 Refaktor | Centang info promo | | | |
| 4 | 2.5 success | Klik Muat ulang | | | |
| 5 | 2.5 empty | Klik Uji data kosong | | | |
| 6 | 2.5 error | Klik Uji error 404 | | | |
| 7 | 2.6 a11y | Tab + Enter pada tombol/foto | | | |
| 8 | Console | Seluruh pengujian | | | |
