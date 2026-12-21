// js/galeri.js — render galeri alat + empat state antarmuka
import { ambilJSON } from "./api.js";
import { Alat, el } from "./utils.js";

const URL_AWAL = "data/produk.json";
const PESAN_AWAL = "Klik foto alat untuk melihat namanya di sini.";
const grid = document.querySelector("#grid-produk");
const statusBox = document.querySelector("#status-galeri");
const tombolCoba = document.querySelector("#btn-coba-lagi");
const namaTerpilih = document.querySelector("#nama-terpilih");
const KELAS_STATUS = {
  loading: "status status--loading",
  empty: "status status--empty",
  success: "status status--success",
  error: "status status--error",
};
let urlTerakhir = URL_AWAL;

// Satu pintu untuk semua state: teks, kelas, role aria, dan tombol "Coba lagi".
function aturStatus(pesan, state) {
  statusBox.className = KELAS_STATUS[state] ?? "status";
  statusBox.setAttribute("role", state === "error" ? "alert" : "status");
  statusBox.textContent = pesan;
  statusBox.dataset.state = state; // bukti untuk pengujian
  tombolCoba.hidden = state !== "error";
}

function pilihAlat(kartu, alat) {
  document
    .querySelectorAll(".kartu--aktif")
    .forEach((lain) => lain.classList.remove("kartu--aktif"));
  kartu.classList.add("kartu--aktif");
  namaTerpilih.textContent = `Alat dipilih: ${alat.nama} — ${alat.hargaLabel}`;
}

function kartuAlat(alat) {
  const { nama, kategori, gambar } = alat;

  const foto = el("img", "kartu__gambar");
  foto.src = gambar;
  foto.alt = `Foto ${nama}`;
  foto.width = 320;
  foto.height = 200;
  foto.tabIndex = 0; // bisa difokuskan dengan keyboard
  foto.setAttribute("role", "button");

  const kartu = el(
    "article", "kartu", "",
    foto,
    el("h3", "kartu__judul", nama),
    el("p", "kartu__kategori", kategori),
    el("p", "kartu__harga", alat.hargaLabel)
  );

  foto.addEventListener("click", () => pilihAlat(kartu, alat));
  foto.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pilihAlat(kartu, alat);
    }
  });

  // Efek hover memakai classList
  kartu.addEventListener("mouseenter", () => kartu.classList.add("kartu--sorot"));
  kartu.addEventListener("mouseleave", () => kartu.classList.remove("kartu--sorot"));

  return kartu;
}

export async function muatGaleri(url = URL_AWAL) {
  urlTerakhir = url;
  aturStatus("Memuat data alat…", "loading");
  statusBox.setAttribute("aria-busy", "true");
  grid.replaceChildren();
  namaTerpilih.textContent = PESAN_AWAL;

  try {
    const data = await ambilJSON(url);

    if (!Array.isArray(data) || data.length === 0) {
      aturStatus("Belum ada alat untuk ditampilkan. Coba muat ulang data.", "empty");
      return;
    }

    grid.replaceChildren(...data.map((item) => kartuAlat(new Alat(item))));
    aturStatus(`${data.length} alat berhasil dimuat.`, "success");
  } catch (galat) {
    aturStatus(
      `Gagal memuat data: ${galat.message}. Periksa koneksi lalu coba lagi.`,
      "error"
    );
  } finally {
    statusBox.setAttribute("aria-busy", "false");
  }
}

// Dipakai tombol "Coba lagi": ulangi permintaan terakhir
export const muatUlang = () => muatGaleri(urlTerakhir);
