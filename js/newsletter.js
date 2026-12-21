// js/newsletter.js — interaksi checkbox info promo
const langganan = document.querySelector("#langganan");
const statusNewsletter = document.querySelector("#status-newsletter");

langganan.addEventListener("change", () => {
  const aktif = langganan.checked;
  statusNewsletter.textContent = aktif
    ? "Terima kasih, Anda akan menerima info promo rental."
    : "Langganan info promo dibatalkan.";
  statusNewsletter.className = `status status--${aktif ? "success" : "empty"}`;
  statusNewsletter.dataset.state = aktif ? "success" : "empty";
});
