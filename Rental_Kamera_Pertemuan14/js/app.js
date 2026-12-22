import { ambilJSON } from "./api.js";
import { aturStatus, kartuProduk, rupiah } from "./ui.js";

const $ = (s) => document.querySelector(s);
const status = $("#status"), detail = $("#detail"), grid = $("#grid");
const template = $("#tpl-kartu"), statik = $("#daftar-statik");

function tampilkanDetail(p) {
  detail.textContent = `${p.nama}: ${rupiah(p.harga)} per hari`;
  detail.dataset.state = "pilih";
}

async function muatGaleri(url = "data/produk.json") {
  aturStatus(status, "Memuat alat…", "loading");
  grid.replaceChildren();
  try {
    const data = await ambilJSON(url);
    statik.classList.toggle("d-none", data.length > 0);
    if (data.length === 0) {
      aturStatus(status, "Belum ada alat untuk ditampilkan.", "empty");
      return;
    }
    grid.replaceChildren(...data.map((p) => kartuProduk(p, template, tampilkanDetail)));
    aturStatus(status, `${data.length} alat berhasil dimuat.`, "success");
  } catch (galat) {
    statik.classList.remove("d-none");
    aturStatus(status, `Gagal memuat data: ${galat.message}. Klik Muat ulang.`, "error");
  }
}

$("#btn-muat").addEventListener("click", () => muatGaleri());
$("#btn-kosong").addEventListener("click", () => muatGaleri("data/produk-kosong.json"));
$("#btn-error").addEventListener("click", () => muatGaleri("data/tidak-ada.json"));
muatGaleri();
