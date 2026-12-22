const KELAS = { loading: "alert-info", success: "alert-success", empty: "alert-secondary", error: "alert-danger" };

export const rupiah = (n) => `Rp${n.toLocaleString("id-ID")}`;

export function aturStatus(el, pesan, state) {
  el.classList.remove(...Object.values(KELAS));
  el.classList.add(KELAS[state]);
  el.dataset.state = state;
  el.setAttribute("aria-live", state === "error" ? "assertive" : "polite");
  el.textContent = pesan;
}

export function kartuProduk(p, template, saatDetail) {
  const frag = template.content.cloneNode(true);
  frag.querySelector(".produk").dataset.id = p.id;
  frag.querySelector(".card-title").textContent = p.nama;
  frag.querySelector(".card-text").textContent = `${rupiah(p.harga)} per hari`;
  frag.querySelector(".kategori").textContent = p.kategori;
  frag.querySelector(".lihat").addEventListener("click", () => saatDetail(p));
  return frag;
}
