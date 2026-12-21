// js/app.js — titik masuk (entry point) aplikasi
import { muatGaleri, muatUlang } from "./galeri.js";

const tombolMuat = document.querySelector("#btn-muat");
const tombolKosong = document.querySelector("#btn-kosong");
const tombolError = document.querySelector("#btn-error");
const tombolCoba = document.querySelector("#btn-coba-lagi");

tombolMuat.addEventListener("click", () => muatGaleri());
tombolKosong.addEventListener("click", () => muatGaleri("data/produk-kosong.json"));
tombolError.addEventListener("click", () => muatGaleri("data/tidak-ada.json"));
tombolCoba.addEventListener("click", () => muatUlang());

// Muat data saat halaman pertama kali dibuka
muatGaleri();
