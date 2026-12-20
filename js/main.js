/* main.js – Titik awal: state filter, event, dan pemesanan */

const filter = { kategori: "Semua", kata: "" };

function produkTerfilter() {
  return PRODUK.filter(
    (p) =>
      (filter.kategori === "Semua" || p.kategori === filter.kategori) &&
      p.nama.toLowerCase().includes(filter.kata)
  );
}

function perbaruiKatalog() {
  renderKategori(filter.kategori);
  renderProduk(produkTerfilter());
}

function pesanViaWhatsApp() {
  if (Keranjang.kosong()) {
    alert("Keranjang masih kosong. Tambahkan produk dulu.");
    return;
  }
  const pesan = Keranjang.buatPesan(el("buyer").value.trim(), el("note").value.trim());
  window.open(linkWhatsApp(pesan), "_blank", "noopener");
}

/* Satu pendengar klik untuk semua tombol bertanda data-* */
document.addEventListener("click", (e) => {
  const { tambah, kurang, hapus, kategori } = e.target.dataset;

  if (tambah && Keranjang.tambah(tambah)) { renderKeranjang(); animasiKeranjang(); tampilkanKeranjang(true); }
  if (kurang) { Keranjang.kurang(kurang); renderKeranjang(); }
  if (hapus) { Keranjang.hapus(hapus); renderKeranjang(); }
  if (kategori) { filter.kategori = kategori; perbaruiKatalog(); }
});

el("search").addEventListener("input", (e) => {
  filter.kata = e.target.value.toLowerCase().trim();
  perbaruiKatalog();
});

el("openCart").addEventListener("click", () => tampilkanKeranjang(true));
el("closeCart").addEventListener("click", () => tampilkanKeranjang(false));
el("overlay").addEventListener("click", () => tampilkanKeranjang(false));
el("checkout").addEventListener("click", pesanViaWhatsApp);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") tampilkanKeranjang(false);
});

/* Inisialisasi halaman */
function mulai() {
  // Semua tombol/tautan ber-atribut data-wa langsung membuka chat ke nomor toko
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = linkWhatsApp(`Halo ${TOKO.nama}, saya mau tanya produk.`);
  });
  el("addr").textContent = TOKO.alamat;
  el("hours").textContent = TOKO.jamBuka;
  el("year").textContent = new Date().getFullYear();

  perbaruiSemua();
  mulaiDatabase(); // sinkron realtime dengan Firebase
}

function perbaruiSemua() {
  renderPromo();
  perbaruiKatalog();
  renderKeranjang();
}
mulai();
