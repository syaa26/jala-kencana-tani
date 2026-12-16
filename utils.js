/* utils.js – Fungsi bantu yang dipakai di banyak tempat */

/** Ambil elemen berdasarkan id. */
const el = (id) => document.getElementById(id);

/** 240000 -> "Rp240.000" */
const formatRupiah = (angka) => "Rp" + angka.toLocaleString("id-ID");

/** Harga yang dibayar pembeli (harga promo jika ada). */
const hargaAkhir = (produk) => produk.hargaPromo ?? produk.harga;

/** Buat tautan WhatsApp ke nomor toko dengan pesan siap kirim. */
function linkWhatsApp(pesan) {
  return `https://wa.me/${TOKO.whatsapp}?text=${encodeURIComponent(pesan)}`;
}
