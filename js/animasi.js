/* animasi.js – Elemen .reveal muncul halus saat di-scroll */

const pengamat = new IntersectionObserver(
  (daftar) => daftar.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("tampil");
    pengamat.unobserve(e.target);
  }),
  { threshold: 0.12 }
);

const pantau = () =>
  document.querySelectorAll(".reveal:not(.tampil)").forEach((n) => pengamat.observe(n));

pantau();
// Elemen yang dibuat ulang (mis. produk dari database) ikut dipantau
new MutationObserver(pantau).observe(document.body, { childList: true, subtree: true });

/** Tombol keranjang "membal" saat produk ditambahkan. */
function animasiKeranjang() {
  const tombol = el("openCart");
  tombol.classList.remove("bump");
  void tombol.offsetWidth; // memulai ulang animasi
  tombol.classList.add("bump");
}
