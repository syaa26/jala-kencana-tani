/* render.js – Menampilkan data ke halaman (HTML) */
function gambarProduk(p) {
  return p.foto
    ? `<img src="${p.foto}" alt="" loading="lazy">`
    : `<span>${p.ikon}</span>`;
}

function renderPromo() {
  const promo = PRODUK.filter((p) => p.hargaPromo);
  el("promo").hidden = promo.length === 0; // sembunyikan jika tidak ada promo
  el("promoGrid").innerHTML = promo
    .map(
      (p) => `
      <div class="promo-card reveal">
        <span class="ico" aria-hidden="true">${gambarProduk(p)}</span>
        <div>
          <b>${p.nama}</b><br>
          <s>${formatRupiah(p.harga)}</s> <strong>${formatRupiah(p.hargaPromo)}</strong><br>
          <button class="chip" data-tambah="${p.id}">Tambah ke keranjang</button>
        </div>
      </div>`
    )
    .join("");
}

function renderKategori(kategoriAktif) {
  const semua = ["Semua", ...new Set(PRODUK.map((p) => p.kategori))];
  el("chips").innerHTML = semua
    .map(
      (k) =>
        `<button class="chip" aria-pressed="${k === kategoriAktif}" data-kategori="${k}">${k}</button>`
    )
    .join("");
}

function renderProduk(daftar) {
  el("empty").hidden = daftar.length > 0;
  el("grid").innerHTML = daftar
    .map(
      (p) => `
      <article class="card reveal">
        <div class="thumb" aria-hidden="true">${gambarProduk(p)}</div>
        <div class="card-body">
          <span class="cat">${p.kategori}${labelStok(p)}</span>
          <h3>${p.nama}</h3>
          <p>${p.deskripsi}</p>
          <div class="price">
            ${formatRupiah(hargaAkhir(p))}
            ${p.hargaPromo ? `<s>${formatRupiah(p.harga)}</s>` : ""}
          </div>
          ${tombolBeli(p)}
        </div>
      </article>`
    )
    .join("");
}

function renderKeranjang() {
  el("cartCount").textContent = Keranjang.totalItem();
  el("total").textContent = formatRupiah(Keranjang.totalHarga());

  if (Keranjang.kosong()) {
    el("cartItems").innerHTML = "<p>Keranjang masih kosong. Tambahkan produk dari katalog.</p>";
    return;
  }

  el("cartItems").innerHTML = Keranjang.daftar()
    .map(
      ({ produk, jumlah }) => `
      <div class="cart-row">
        <div><b>${produk.nama}</b><br>${formatRupiah(hargaAkhir(produk))}</div>
        <div class="qty">
          <button data-kurang="${produk.id}" aria-label="Kurangi jumlah">−</button>
          ${jumlah}
          <button data-tambah="${produk.id}" aria-label="Tambah jumlah">+</button>
        </div>
        <button class="del" data-hapus="${produk.id}">Hapus</button>
      </div>`
    )
    .join("");
}

function tampilkanKeranjang(buka) {
  el("drawer").classList.toggle("open", buka);
  el("drawer").setAttribute("aria-hidden", String(!buka));
  el("overlay").hidden = !buka;
}

/* Label & tombol sesuai stok dari database */
function labelStok(p) {
  if (p.stok === undefined) return "";
  if (p.stok <= 0) return ' · <b class="habis">Habis</b>';
  if (p.stok <= 5) return ` · <b class="menipis">Sisa ${p.stok}</b>`;
  return ` · Stok ${p.stok}`;
}

function tombolBeli(p) {
  const habis = p.stok <= 0;
  return `<button class="btn" data-tambah="${p.id}" ${habis ? "disabled" : ""}>${habis ? "Stok habis" : "Tambah ke keranjang"}</button>`;
}
