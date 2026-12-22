/* admin.js – Kelola produk, stok, dan promo lewat Firebase */

let koleksi, produk = [], berhenti = null;
let modePilih = false;
const terpilih = new Set();

if (!firebaseSiap()) {
  el("panelLogin").innerHTML = "<h2>Firebase belum diisi</h2><p>Isi FIREBASE_CONFIG di js/config.js (lihat PANDUAN-FIREBASE.md).</p>";
} else {
  firebase.initializeApp(FIREBASE_CONFIG);
  koleksi = firebase.firestore().collection("produk");
  firebase.auth().onAuthStateChanged(tampilkanPanel);
}

function tampilkanPanel(user) {
  el("panelLogin").hidden = !!user;
  el("panelAdmin").hidden = !user;
  el("keluar").hidden = !user;
  if (!user) {
    modePilih = false;
    terpilih.clear();
    perbaruiBar();
    if (el("dlg").open) el("dlg").close();
  }
  if (berhenti) { berhenti(); berhenti = null; }
  if (!user) return;
  berhenti = koleksi.orderBy("nama").onSnapshot(
    (s) => { produk = s.docs.map((d) => ({ id: d.id, ...d.data() })); renderDaftar(); },
    (e) => alert("Gagal memuat data: " + e.message)
  );
}

function renderDaftar() {
  // buang pilihan untuk produk yang sudah tidak ada
  terpilih.forEach((id) => { if (!produk.some((p) => p.id === id)) terpilih.delete(id); });

  el("daftar").innerHTML = produk.length ? produk.map((p) => `
    <article class="baris ${p.stok <= 0 ? "kosong" : ""}">
      <div class="info">${modePilih ? `<input type="checkbox" class="pilih" data-id="${p.id}" ${terpilih.has(p.id) ? "checked" : ""} aria-label="Pilih produk">` : ""}<span class="ico">${p.ikon || "📦"}</span>
        <div><b>${p.nama}</b>
          <small>${p.kategori} · ${formatRupiah(p.harga)}${p.hargaPromo ? ` · Promo ${formatRupiah(p.hargaPromo)}` : ""}</small></div></div>
      <div class="stok">
        <button data-id="${p.id}" data-stok="-1" aria-label="Kurangi stok">−</button>
        <strong>${p.stok ?? 0}</strong>
        <button data-id="${p.id}" data-stok="1" aria-label="Tambah stok">+</button>
        <button data-id="${p.id}" data-stok="10">+10</button>
      </div>
      <div class="aksi-baris">
        <button class="chip" data-id="${p.id}" data-edit>Ubah</button>
        <button class="chip" data-id="${p.id}" data-hapus>Hapus</button>
      </div>
    </article>`).join("") : "<p>Belum ada produk. Klik “Isi data contoh” atau “+ Produk baru”.</p>";

  perbaruiBar();
}

function ubahStok(id, selisih) {
  const p = produk.find((x) => x.id === id);
  koleksi.doc(id).update({ stok: Math.max(0, (p.stok || 0) + selisih) });
}

function bukaForm(id) {
  const p = produk.find((x) => x.id === id) || { ikon: "📦", stok: 0 };
  el("judulForm").textContent = id ? "Ubah produk" : "Produk baru";
  el("fId").value = id || "";
  el("fNama").value = p.nama || "";
  el("fKategori").value = p.kategori || "";
  el("fIkon").value = p.ikon;
  el("fHarga").value = p.harga ?? "";
  el("fStok").value = p.stok;
  el("fPromo").value = p.hargaPromo ?? "";
  el("fDeskripsi").value = p.deskripsi || "";
  aturFotoForm(id ? p : null);
  el("dlg").showModal();
}

let fotoBaru = null; // null = tidak diubah, "" = dihapus, teks = foto baru

function kecilkanGambar(file, sisiMax = 400, kualitas = 0.7) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const skala = Math.min(1, sisiMax / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * skala);
      c.height = Math.round(img.height * skala);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", kualitas));
    };
    img.onerror = reject;
    img.src = url;
  });
}

function tampilPratinjau(src) {
  el("fPratinjau").src = src || "";
  el("fPratinjau").hidden = !src;
  el("hapusFoto").hidden = !src;
}

/* Dipanggil setiap kali form dibuka: aturFotoForm(null) untuk produk baru, aturFotoForm(produk) untuk edit */
function aturFotoForm(p) {
  fotoBaru = null;
  el("fFoto").value = "";
  tampilPratinjau(p && p.foto ? p.foto : "");
}

el("fFoto").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    fotoBaru = await kecilkanGambar(file);
    tampilPratinjau(fotoBaru);
  } catch {
    alert("Foto tidak bisa dibaca, coba foto lain.");
  }
});

el("hapusFoto").addEventListener("click", () => {
  fotoBaru = "";
  el("fFoto").value = "";
  tampilPratinjau("");
});

async function simpanProduk(e) {
  e.preventDefault();
  const id = el("fId").value;
  const promo = el("fPromo").value;
  const data = {
    nama: el("fNama").value.trim(),
    kategori: el("fKategori").value.trim(),
    ikon: el("fIkon").value.trim() || "📦",
    harga: Number(el("fHarga").value),
    stok: Number(el("fStok").value),
    deskripsi: el("fDeskripsi").value.trim(),
    hargaPromo: promo ? Number(promo) : firebase.firestore.FieldValue.delete(),
  };
  if (fotoBaru !== null) {
    data.foto = fotoBaru || firebase.firestore.FieldValue.delete();
  }
  try {
    await koleksi.doc(id || undefined).set(data, { merge: true });
    el("dlg").close();
  } catch (err) {
    alert("Gagal menyimpan: " + err.message);
  }
}

async function isiDataContoh() {
  if (produk.length && !confirm("Produk sudah ada. Tetap tambahkan data contoh?")) return;
  const batch = firebase.firestore().batch();
  PRODUK.forEach(({ id, ...isi }) => batch.set(koleksi.doc(), { ...isi, stok: 50 }));
  await batch.commit();
}

/* ===== Pilih beberapa produk lalu hapus sekaligus ===== */

function perbaruiBar() {
  const bar = el("barPilih");
  if (!bar) return; // HTML bar belum dipasang
  bar.hidden = !modePilih;
  if (el("btnPilih")) el("btnPilih").hidden = modePilih;
  el("infoPilih").textContent = terpilih.size + " dipilih";
  el("hapusTerpilih").disabled = terpilih.size === 0;
  el("hapusTerpilih").textContent = terpilih.size ? `Hapus (${terpilih.size})` : "Hapus";
  document.body.classList.toggle("mode-pilih", modePilih);
}

function masukModePilih() {
  modePilih = true;
  terpilih.clear();
  renderDaftar();
}

function keluarModePilih() {
  modePilih = false;
  terpilih.clear();
  renderDaftar();
}

async function hapusPilihan() {
  const ids = [...terpilih];
  if (!ids.length) return;
  if (!confirm(`Hapus ${ids.length} produk terpilih? Tindakan ini tidak bisa dibatalkan.`)) return;
  el("hapusTerpilih").disabled = true;
  try {
    for (let i = 0; i < ids.length; i += 400) { // batas Firestore 500 operasi per batch
      const batch = firebase.firestore().batch();
      ids.slice(i, i + 400).forEach((id) => batch.delete(koleksi.doc(id)));
      await batch.commit();
    }
    keluarModePilih();
  } catch (err) {
    alert("Gagal menghapus: " + err.message);
    perbaruiBar();
  }
}

function pasangKlik(id, fungsi) {
  const elemen = el(id);
  if (elemen) elemen.addEventListener("click", fungsi);
}

document.addEventListener("change", (e) => {
  if (!e.target.classList.contains("pilih")) return;
  const id = e.target.dataset.id;
  if (e.target.checked) terpilih.add(id); else terpilih.delete(id);
  perbaruiBar();
});

pasangKlik("btnPilih", masukModePilih);
pasangKlik("batalPilih", keluarModePilih);
pasangKlik("hapusTerpilih", hapusPilihan);
pasangKlik("pilihSemua", () => {
  const kotak = [...document.querySelectorAll(".pilih")];
  const semuaSudah = kotak.length > 0 && kotak.every((c) => terpilih.has(c.dataset.id));
  kotak.forEach((c) => {
    c.checked = !semuaSudah;
    if (c.checked) terpilih.add(c.dataset.id); else terpilih.delete(c.dataset.id);
  });
  perbaruiBar();
});

/* ===== Event lainnya ===== */

el("formLogin").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await firebase.auth().signInWithEmailAndPassword(el("email").value, el("sandi").value);
  } catch {
    el("pesanLogin").textContent = "Email atau kata sandi salah.";
  }
});
el("keluar").addEventListener("click", () => firebase.auth().signOut());
el("btnTambah").addEventListener("click", () => bukaForm(null));
el("btnContoh").addEventListener("click", isiDataContoh);
el("batalForm").addEventListener("click", () => el("dlg").close());
el("formProduk").addEventListener("submit", simpanProduk);

el("daftar").addEventListener("click", (e) => {
  // saat mode pilih: ketuk di mana saja pada baris untuk mencentang / membatalkan centang
  if (modePilih) {
    const baris = e.target.closest(".baris");
    if (baris && !e.target.closest("button") && !e.target.classList.contains("pilih")) {
      const kotak = baris.querySelector(".pilih");
      if (kotak) {
        kotak.checked = !kotak.checked;
        kotak.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    return;
  }
  const { id, stok, edit, hapus } = e.target.dataset;
  if (stok) ubahStok(id, Number(stok));
  if (edit !== undefined) bukaForm(id);
  if (hapus !== undefined && confirm("Hapus produk ini?")) koleksi.doc(id).delete();
});

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");

const inputSandi = document.getElementById("sandi");
const tombolMata = document.getElementById("lihatSandi");
if (inputSandi && tombolMata) {
  tombolMata.addEventListener("click", () => {
    const tampil = inputSandi.type === "password";
    inputSandi.type = tampil ? "text" : "password";
    tombolMata.textContent = tampil ? "🙈" : "👁";
  });
}