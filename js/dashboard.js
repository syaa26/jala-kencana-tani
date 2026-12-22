/* Kartu ringkasan: dihitung ulang setiap daftar produk berubah */
function gambarRingkasan() {
  const jumlah = (syarat) => produk.filter(syarat).length;
  const stok = (p) => Number(p.stok) || 0;
  const kartu = [
    ["Total produk", produk.length, "📦"],
    ["Total stok", produk.reduce((t, p) => t + stok(p), 0), "🧮"],
    ["Stok habis", jumlah((p) => stok(p) <= 0), "⛔"],
    ["Stok menipis (1–5)", jumlah((p) => stok(p) > 0 && stok(p) <= 5), "⚠️"],
    ["Sedang promo", jumlah((p) => p.hargaPromo), "🏷️"],
    ["Nilai stok (harga jual)", formatRupiah(produk.reduce((t, p) => t + stok(p) * (p.harga || 0), 0)), "💰"],
  ];
  el("kpi").innerHTML = kartu.map(([nama, nilai, ikon]) => `<div><small>${nama}</small><strong>${nilai}</strong><i>${ikon}</i></div>`).join("");
  const user = firebase.apps.length && firebase.auth().currentUser;
  el("emailAdmin").textContent = user ? user.email : "";
}
new MutationObserver(gambarRingkasan).observe(el("daftar"), { childList: true });