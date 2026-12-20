/* cart.js – Logika keranjang belanja (tanpa urusan tampilan) */

const Keranjang = {
  isi: {}, // { idProduk: jumlah }

  /** Tambah 1 item. Mengembalikan false jika melebihi stok. */
  tambah(id) {
    const produk = PRODUK.find((p) => String(p.id) === String(id));
    if (!produk) return false;
    if ((this.isi[id] || 0) >= (produk.stok ?? Infinity)) {
      alert("Maaf, stok produk ini tidak mencukupi.");
      return false;
    }
    this.isi[id] = (this.isi[id] || 0) + 1;
    return true;
  },

  kurang(id) {
    this.isi[id] -= 1;
    if (this.isi[id] <= 0) this.hapus(id);
  },

  hapus(id) {
    delete this.isi[id];
  },

  /** Daftar item lengkap dengan data produk dan subtotal. */
  daftar() {
    return Object.entries(this.isi).flatMap(([id, jumlah]) => {
      const produk = PRODUK.find((p) => String(p.id) === id);
      return produk ? [{ produk, jumlah, subtotal: hargaAkhir(produk) * jumlah }] : [];
    });
  },

  totalItem() {
    return this.daftar().reduce((sum, item) => sum + item.jumlah, 0);
  },

  totalHarga() {
    return this.daftar().reduce((sum, item) => sum + item.subtotal, 0);
  },

  kosong() {
    return this.daftar().length === 0;
  },

  /** Susun teks pesanan untuk dikirim ke WhatsApp. */
  buatPesan(namaPembeli, catatan) {
    const baris = this.daftar().map(
      ({ produk, jumlah, subtotal }, i) =>
        `${i + 1}. ${produk.nama} x${jumlah} = ${formatRupiah(subtotal)}`
    );
    return [
      `Halo ${TOKO.nama}, saya ingin memesan:`,
      ...baris,
      "",
      `Total: ${formatRupiah(this.totalHarga())}`,
      `Nama: ${namaPembeli || "-"}`,
      `Alamat/catatan: ${catatan || "-"}`,
    ].join("\n");
  },
};
